import io
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / 'deps'))
os.environ['HF_HUB_OFFLINE'] = '1'

import torch
import trimesh
from PIL import Image
from tsr.system import TSR


def report_stage(name):
    print(f'[stage] {name}', file=sys.stderr, flush=True)


def pick_resolution(device):
    env_val = os.environ.get('MYTHINGS_3D_RES', '').strip()
    if env_val.isdigit():
        return max(96, min(256, int(env_val)))
    return 192 if device == 'cuda' else 128


@torch.inference_mode()
def generate(raw):
    with Image.open(io.BytesIO(raw)) as source:
        if max(source.size) > 2048:
            raise ValueError('Input too large')
        image = source.convert('RGBA')

    bounds = image.getchannel('A').point(lambda x: 255 if x > 30 else 0).getbbox()
    if not bounds:
        raise ValueError('Empty input')
    image = image.crop(bounds)
    side = int(max(image.size) / 0.84)
    bg = Image.new('RGB', (side, side), (128, 128, 128))
    bg.paste(image, ((side - image.width) // 2, (side - image.height) // 2), image)

    device = 'cuda' if torch.cuda.is_available() else 'cpu'
    resolution = pick_resolution(device)

    report_stage('loading_model')
    model = TSR.from_pretrained(str(ROOT), 'config.yaml', 'model.ckpt').eval().to(device)
    model.renderer.set_chunk_size(65536)

    report_stage('reconstructing')
    scene = model([bg], device=device)

    report_stage('extracting_mesh')
    mesh = model.extract_mesh(scene, True, resolution=resolution)[0]
    mesh.vertices = mesh.vertices[:, [1, 2, 0]]
    if mesh.volume < 0:
        mesh.invert()
    trimesh.smoothing.filter_taubin(mesh, lamb=0.5, nu=0.45, iterations=8)

    # The decoder predicts display RGB. GLB vertex colors use linear RGB.
    rgb = mesh.visual.vertex_colors[:, :3].astype('float32') / 255.0
    mesh.visual.vertex_colors[:, :3] = (
        ((rgb + 0.055) / 1.055) ** 2.4 * 255.0
    ).round().astype('uint8')

    report_stage('exporting')
    print(f'{device} res={resolution} v={len(mesh.vertices)} f={len(mesh.faces)}', file=sys.stderr, flush=True)
    return mesh.export(file_type='glb')


if __name__ == '__main__':
    sys.stdout.buffer.write(generate(sys.stdin.buffer.read()))

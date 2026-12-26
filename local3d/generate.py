import os, sys, io
from pathlib import Path
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/'deps'))
os.environ['HF_HUB_OFFLINE']='1'
import torch
import trimesh
from PIL import Image
from tsr.system import TSR

@torch.inference_mode()
def generate(raw):
    with Image.open(io.BytesIO(raw)) as source:
        if max(source.size)>2048: raise ValueError('Input too large')
        image=source.convert('RGBA')
    bounds=image.getchannel('A').point(lambda x:255 if x>30 else 0).getbbox()
    if not bounds: raise ValueError('Empty input')
    image=image.crop(bounds)
    side=int(max(image.size)/.84)
    bg=Image.new('RGB',(side,side),(128,128,128))
    bg.paste(image,((side-image.width)//2,(side-image.height)//2),image)
    device='cuda' if torch.cuda.is_available() else 'cpu'
    model=TSR.from_pretrained(str(ROOT),'config.yaml','model.ckpt').eval().to(device)
    model.renderer.set_chunk_size(65536)
    scene=model([bg],device=device)
    mesh=model.extract_mesh(scene,True,resolution=144)[0]
    mesh.vertices=mesh.vertices[:,[1,2,0]]
    if mesh.volume<0: mesh.invert()
    trimesh.smoothing.filter_taubin(mesh, lamb=0.5, nu=0.45, iterations=8)
    # The decoder predicts display RGB. GLB vertex colors use linear RGB.
    rgb=mesh.visual.vertex_colors[:,:3].astype('float32')/255
    mesh.visual.vertex_colors[:,:3]=(((rgb+.055)/1.055)**2.4*255).round().astype('uint8')
    print(device,len(mesh.vertices),len(mesh.faces),file=sys.stderr)
    return mesh.export(file_type='glb')

if __name__=='__main__':
    sys.stdout.buffer.write(generate(sys.stdin.buffer.read()))

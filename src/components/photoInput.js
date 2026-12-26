import { canvasToBlob, createThumbnailBlob } from '../utils'

export async function preparePhoto(file) {
  const image = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  try {
    const ratio = Math.min(1, 1400 / Math.max(image.width, image.height))
    canvas.width = Math.max(1, Math.round(image.width * ratio))
    canvas.height = Math.max(1, Math.round(image.height * ratio))
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
  } finally {
    image.close()
  }
  const [photo, thumb] = await Promise.all([
    canvasToBlob(canvas, 'image/webp', 0.9), createThumbnailBlob(canvas, 420, 0.85)
  ])
  if (!photo) throw Error('照片压缩失败')
  return { canvas, photo, thumb }
}

// Limit clipboard and file handling to the form that received the user's action.
export function bindPhotoInput(form, onPhoto) {
  const input = form.querySelector('input[type=file]')
  const zone = form.querySelector('.captureZone')
  input.onchange = () => {
    const file = input.files?.[0]
    input.value = ''
    if (file) onPhoto(file)
  }
  form.onpaste = e => {
    const image = [...e.clipboardData.files].find(f => f.type.startsWith('image/'))
    if (!image) return
    e.preventDefault()
    onPhoto(image)
  }
  form.ondragover = e => {
    if (!e.dataTransfer.types.includes('Files')) return
    e.preventDefault()
    zone.classList.add('dragOver')
  }
  form.ondragleave = e => {
    if (!form.contains(e.relatedTarget)) zone.classList.remove('dragOver')
  }
  form.ondrop = e => {
    e.preventDefault()
    zone.classList.remove('dragOver')
    const file = [...e.dataTransfer.files].find(f => f.type.startsWith('image/'))
    if (file) onPhoto(file)
  }
  return (camera = false) => {
    if (camera) input.setAttribute('capture', 'environment')
    else input.removeAttribute('capture')
    input.click()
  }
}

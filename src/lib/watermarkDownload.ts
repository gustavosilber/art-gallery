type WatermarkOptions = {
  imageUrl: string
  author: string
  title?: string
  exhibition: string
  year?: number
}

function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48)
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('No se pudo cargar la imagen'))
    image.src = url
  })
}

function drawDiagonalMarks(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  text: string,
) {
  const size = Math.max(14, Math.round(Math.min(width, height) * 0.028))
  ctx.save()
  ctx.translate(width / 2, height / 2)
  ctx.rotate((-28 * Math.PI) / 180)
  ctx.font = `500 ${size}px "DM Sans", "Helvetica Neue", sans-serif`
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const stepX = Math.max(180, Math.round(ctx.measureText(text).width + 64))
  const stepY = Math.round(size * 4.2)
  const cols = Math.ceil(width / stepX) + 3
  const rows = Math.ceil(height / stepY) + 3

  for (let row = -rows; row <= rows; row += 1) {
    for (let col = -cols; col <= cols; col += 1) {
      ctx.fillText(text, col * stepX, row * stepY)
    }
  }
  ctx.restore()
}

function drawCreditBar(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  author: string,
  exhibition: string,
  year?: number,
) {
  const barH = Math.max(36, Math.round(height * 0.07))
  const pad = Math.round(barH * 0.28)
  const gradient = ctx.createLinearGradient(0, height - barH * 1.6, 0, height)
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0)')
  gradient.addColorStop(0.45, 'rgba(0, 0, 0, 0.35)')
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.72)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, height - barH * 1.6, width, barH * 1.6)

  const authorSize = Math.max(13, Math.round(barH * 0.38))
  const metaSize = Math.max(11, Math.round(barH * 0.28))
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
  ctx.font = `500 ${authorSize}px "DM Sans", "Helvetica Neue", sans-serif`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(`© ${author}`, pad, height - pad - metaSize - 4)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)'
  ctx.font = `400 ${metaSize}px "DM Sans", "Helvetica Neue", sans-serif`
  const meta = year ? `${exhibition} · ${year}` : exhibition
  ctx.fillText(meta, pad, height - pad)
}

export async function downloadWatermarkedPhoto({
  imageUrl,
  author,
  title,
  exhibition,
  year,
}: WatermarkOptions) {
  const image = await loadImage(imageUrl)
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth || image.width
  canvas.height = image.naturalHeight || image.height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('No se pudo preparar la descarga')

  ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
  drawDiagonalMarks(ctx, canvas.width, canvas.height, `${author} · ${exhibition}`)
  drawCreditBar(ctx, canvas.width, canvas.height, author, exhibition, year)

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.9),
  )
  if (!blob) throw new Error('No se pudo generar la imagen')

  const parts = ['esencia-merlo', slugify(author)]
  if (title) parts.push(slugify(title))
  const filename = `${parts.filter(Boolean).join('-')}.jpg`

  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = objectUrl
  link.download = filename
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500)
}

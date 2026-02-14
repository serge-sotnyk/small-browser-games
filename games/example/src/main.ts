// Example game: bouncing ball on canvas

const canvas = document.getElementById('game') as HTMLCanvasElement
const ctx = canvas.getContext('2d')!

let x = canvas.width / 2
let y = canvas.height / 2
let dx = 3
let dy = 2
const radius = 15

function draw(): void {
  ctx.fillStyle = '#1a1a2e'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Draw ball
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fillStyle = '#e94560'
  ctx.fill()
  ctx.closePath()

  // Draw title
  ctx.fillStyle = '#eee'
  ctx.font = '16px system-ui'
  ctx.textAlign = 'center'
  ctx.fillText('Click to change direction!', canvas.width / 2, 30)

  // Bounce off walls
  if (x + dx > canvas.width - radius || x + dx < radius) dx = -dx
  if (y + dy > canvas.height - radius || y + dy < radius) dy = -dy

  x += dx
  y += dy

  requestAnimationFrame(draw)
}

canvas.addEventListener('click', () => {
  dx = (Math.random() - 0.5) * 8
  dy = (Math.random() - 0.5) * 8
})

draw()

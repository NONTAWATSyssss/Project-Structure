import app from './app.js'

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 3000)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new RangeError('PORT must be an integer between 1 and 65535')
}

app.listen(port, host, (error) => {
  if (error) {
    throw error
  }

  console.log(`Backend listening on http://${host}:${port}`)
})

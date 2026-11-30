import app from './app.js'
import { host, port } from './config/http.js'

app.listen(port, host, (error) => {
  if (error) {
    throw error
  }

  console.log(`Backend listening on http://${host}:${port}`)
})

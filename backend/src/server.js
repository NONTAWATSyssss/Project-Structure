import express from 'express'

import healthRouter from './routes/health.js'

const app = express()
const host = '127.0.0.1'
const port = 3000

app.use('/api/health', healthRouter)

app.listen(port, host, (error) => {
  if (error) {
    throw error
  }

  console.log(`Backend listening on http://${host}:${port}`)
})

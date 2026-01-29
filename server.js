import { createServer } from 'http'
import sirv from 'sirv'
import handler from './api/reframe.js'

const serve = sirv('dist', { single: true })
const port = process.env.PORT || 3000

const server = createServer((req, res) => {
  if (req.url === '/api/reframe') {
    let body = ''
    req.on('data', (chunk) => { body += chunk })
    req.on('end', () => {
      try {
        req.body = body ? JSON.parse(body) : {}
      } catch {
        req.body = {}
      }
      res.status = (code) => { res.statusCode = code; return res }
      const origEnd = res.end.bind(res)
      res.json = (data) => {
        res.setHeader('Content-Type', 'application/json')
        origEnd(JSON.stringify(data))
      }
      handler(req, res)
    })
  } else {
    serve(req, res)
  }
})

server.listen(port, () => {
  console.log(`Server running on port ${port}`)
})

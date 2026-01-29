import 'dotenv/config'
import { createServer } from 'http'
import handler from './api/reframe.js'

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
      // Shim Vercel's res.status().json() / res.end()
      res.status = (code) => { res.statusCode = code; return res }
      const origEnd = res.end.bind(res)
      res.json = (data) => {
        res.setHeader('Content-Type', 'application/json')
        origEnd(JSON.stringify(data))
      }
      handler(req, res)
    })
  } else {
    res.writeHead(404)
    res.end('Not found')
  }
})

server.listen(3000, () => {
  console.log('API dev server running on http://localhost:3000')
})

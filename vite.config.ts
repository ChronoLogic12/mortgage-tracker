import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const DATA_FILE = path.resolve(__dirname, 'data.json')

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'mortgage-data-api',
      configureServer(server) {
        server.middlewares.use('/api/mortgage-data', (req, res) => {
          res.setHeader('Content-Type', 'application/json')

          if (req.method === 'GET') {
            const data = fs.readFileSync(DATA_FILE, 'utf-8')
            res.end(data)
            return
          }

          if (req.method === 'POST') {
            let body = ''
            req.on('data', (chunk) => { body += chunk })
            req.on('end', () => {
              const incoming: { date: string; totalRemaining: number | null } = JSON.parse(body)
              const data: { date: string; totalRemaining: number | null }[] = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
              const idx = data.findIndex((e) => e.date === incoming.date)
              if (idx >= 0) {
                data[idx] = incoming
              } else {
                data.push(incoming)
                data.sort((a, b) => a.date.localeCompare(b.date))
              }
              fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
              res.end(JSON.stringify(data))
            })
            return
          }

          if (req.method === 'DELETE') {
            let body = ''
            req.on('data', (chunk) => { body += chunk })
            req.on('end', () => {
              const { date }: { date: string } = JSON.parse(body)
              const data: { date: string; totalRemaining: number | null }[] = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
              const filtered = data.filter((e) => e.date !== date)
              fs.writeFileSync(DATA_FILE, JSON.stringify(filtered, null, 2))
              res.end(JSON.stringify(filtered))
            })
            return
          }

          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed' }))
        })
      },
    },
  ],
})

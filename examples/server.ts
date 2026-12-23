// Run with "pulse examples/server.ts". Stop with Ctrl+C.
import { serve } from 'pulse'

serve({
  port: Number(process.env.PORT ?? 3000),
  async fetch(request: Request) {
    const url = new URL(request.url)
    if (request.method === 'GET' && url.pathname === '/') {
      const name = url.searchParams.get('name') ?? 'Pulse'
      return Response.json({ message: `こんにちは、${name}！` })
    }
    if (request.method === 'POST' && url.pathname === '/echo') {
      return new Response(await request.text())
    }
    return new Response('Not found', { status: 404 })
  }
})

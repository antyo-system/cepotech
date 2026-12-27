import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function servePlayPage(): Plugin {
  const rewritePlay = (
    req: { url?: string },
    _res: unknown,
    next: () => void,
  ) => {
    if (req.url === '/play' || req.url?.startsWith('/play?')) {
      req.url = req.url.replace('/play', '/play/index.html')
    }
    next()
  }

  return {
    name: 'serve-play-page',
    configureServer(server) {
      server.middlewares.use(rewritePlay)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewritePlay)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [servePlayPage(), react(), tailwindcss()],
})

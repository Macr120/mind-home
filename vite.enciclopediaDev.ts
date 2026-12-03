import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

/**
 * En desarrollo sirve en `/_enciclopedia/` lo que deja
 * `npm run enciclopedia:publicar -- --salida .enciclopedia-dev`, para probar
 * entradas de fábrica sin publicarlas en R2. No vive en `public/` a propósito:
 * Vite copiaría esa carpeta al build de producción.
 */
export function enciclopediaDev(): Plugin {
  return {
    name: 'mph-enciclopedia-dev',
    apply: 'serve',
    configureServer(server) {
      const raiz = path.resolve(server.config.root, '.enciclopedia-dev')
      server.middlewares.use('/_enciclopedia', (req, res) => {
        const ruta = path.join(raiz, decodeURIComponent((req.url ?? '').split('?')[0]))
        if (!ruta.startsWith(raiz) || !existsSync(ruta) || !statSync(ruta).isFile()) {
          res.statusCode = 404
          return res.end()
        }
        res.setHeader('Content-Type', ruta.endsWith('.json') ? 'application/json' : 'application/octet-stream')
        res.end(readFileSync(ruta))
      })
    },
  }
}

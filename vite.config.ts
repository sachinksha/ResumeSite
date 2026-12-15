import { existsSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { projects } from './src/data/projects.ts'

const SITE = 'https://sachinkiranshah.com'

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** index.html with its title and link-preview tags swapped for a page's own. */
function withMeta(html: string, page: { title: string; description: string; path: string; image?: string }): string {
  const set = (pattern: RegExp, value: string) => {
    if (!pattern.test(html)) throw new Error(`project pages: index.html has no ${pattern}`)
    html = html.replace(pattern, (_, before: string) => `${before}${escape(value)}"`)
  }
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
  set(/(<meta name="description" content=")[^"]*"/, page.description)
  set(/(<meta property="og:title" content=")[^"]*"/, page.title)
  set(/(<meta property="og:description" content=")[^"]*"/, page.description)
  set(/(<meta property="og:url" content=")[^"]*"/, `${SITE}${page.path}`)
  set(/(<meta property="og:type" content=")[^"]*"/, 'website')
  if (page.image) {
    set(/(<meta property="og:image" content=")[^"]*"/, `${SITE}${page.image}`)
    set(/(<meta property="og:image:width" content=")[^"]*"/, '1200')
    set(/(<meta property="og:image:height" content=")[^"]*"/, '630')
    set(/(<meta property="og:image:alt" content=")[^"]*"/, `Screenshot of ${page.title.split(' | ')[0]}`)
    set(/(<meta name="twitter:card" content=")[^"]*"/, 'summary_large_image')
  }
  return html
}

/**
 * Writes projects/index.html and projects/<id>/index.html beside index.html: the same app, but
 * each with its own title and preview, so a shared link shows the project, not the CV. The app
 * picks the page from the address (src/route.ts).
 */
function projectPages(): Plugin {
  return {
    name: 'project-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') throw new Error('project pages: no index.html in the build')
      const html = String(index.source)
      const emit = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source })
      emit('projects/index.html', withMeta(html, { title: 'Projects | Sachin Kiran Shah', description: 'Games, tools and client websites designed and built by Sachin Kiran Shah, with screenshots and how each is made.', path: '/projects/' }))
      for (const p of projects) {
        // Link previews need a small JPEG or PNG (WhatsApp skips WebP and big files):
        // public/projects/<id>/preview.jpg, 1200×630, cut from the first desktop screenshot.
        const image = `/projects/${p.id}/preview.jpg`
        if (!existsSync(`public${image}`)) throw new Error(`project pages: missing public${image}`)
        emit(`projects/${p.id}/index.html`, withMeta(html, { title: `${p.name} | Sachin Kiran Shah`, description: p.tagline, path: `/projects/${p.id}/`, image }))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), projectPages()],
})

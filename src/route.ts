import { projectById } from './data/projects'
import type { ProjectPage } from './types/project'

export type Route = { kind: 'cv' } | { kind: 'projects' } | { kind: 'project'; project: ProjectPage } | { kind: 'missing' }

/** Which page an address shows: "/" the CV, "/projects" the list, "/projects/<id>" one project. */
export function resolveRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/' || path === '/index.html') return { kind: 'cv' }
  if (path === '/projects') return { kind: 'projects' }
  const match = /^\/projects\/([a-z0-9-]+)$/.exec(path)
  const project = match ? projectById(match[1]!) : undefined
  return project ? { kind: 'project', project } : { kind: 'missing' }
}

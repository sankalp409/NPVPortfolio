import { readdir } from 'node:fs/promises'
import { basename, isAbsolute, relative, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { projects } from './src/data/projects.js'

const isVercel = process.env.VERCEL === '1'
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true' && !isVercel
const projectMediaModuleId = 'virtual:project-media'
const resolvedProjectMediaModuleId = `\0${projectMediaModuleId}`
const projectMediaAliases: Record<string, string[]> = {
  'drone-development-kk2-flight-controller': ['drone development'],
  'apna-dost': ['macropad'],
  'sallen-key-active-low-pass-filter': ['salenkey images'],
  'pwm-solar-charge-controller': ['pwm solar charge'],
  'khet-mitra': ['khet mitra'],
  'vehicle-tracking-accident-alert-system': ['vehicle tracking'],
  'land-mine-detecting-robot-v1-v2': ['landmine'],
  'raspberry-pi-embedded-development': ['raspberry pi embedded'],
  'lm3915-based-5-led-audio-vu-meter': ['vu meterimages'],
  'home-automation-systems': ['home automation'],
  'digital-logic-design-verilog-hdl': ['logic design & hdl'],
}

function normalizeFolderName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function isMissingPathError(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT'
}

function createProjectMediaPlugin(): Plugin {
  const projectMediaDirectory = resolve(process.cwd(), 'public', 'images', 'projects')
  const pressGalleryDirectory = resolve(process.cwd(), 'public', 'images', 'gallery', 'press')
  const folderToProject = new Map<string, typeof projects[number]>()
  let base = '/'

  for (const project of projects) {
    const folderNames = [project.slug, project.title, ...(projectMediaAliases[project.slug] ?? [])]
    for (const folderName of folderNames) {
      folderToProject.set(normalizeFolderName(folderName), project)
    }
  }

  async function findMediaFiles(directory: string): Promise<string[]> {
    let entries
    try {
      entries = await readdir(directory, { withFileTypes: true })
    } catch (error) {
      if (isMissingPathError(error)) return []
      throw error
    }

    const nestedFiles = await Promise.all(entries.map(async (entry) => {
      const entryPath = resolve(directory, entry.name)
      if (entry.isDirectory()) return findMediaFiles(entryPath)
      if (!entry.isFile()) return []
      return [entryPath]
    }))

    return nestedFiles.flat().sort((first, second) => first.localeCompare(second))
  }

  function getMediaType(filePath: string): 'image' | 'video' | null {
    const extension = filePath.slice(filePath.lastIndexOf('.')).toLowerCase()
    if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif', '.bmp', '.svg'].includes(extension)) return 'image'
    if (['.mp4', '.webm', '.ogg', '.mov', '.m4v'].includes(extension)) return 'video'
    return null
  }

  function toMediaItem(filePath: string, label: string) {
    const type = getMediaType(filePath)
    if (!type) return null

    const filename = basename(filePath).replace(/\.[^.]+$/, '')
    const caption = filename.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
    const relativePath = relative(resolve(process.cwd(), 'public'), filePath)
    const src = `${base}${relativePath.split(/[\\/]/).map((segment) => encodeURIComponent(segment).replace(/%26/gi, '&')).join('/')}`

    return {
      type,
      src,
      alt: type === 'image' ? `${label}: ${caption}` : undefined,
      caption,
    }
  }

  async function createMediaManifest() {
    const projectMedia: Record<string, NonNullable<ReturnType<typeof toMediaItem>>[]> = {}
    const directories = await readdir(projectMediaDirectory, { withFileTypes: true }).catch((error: unknown) => {
      if (isMissingPathError(error)) return []
      throw error
    })

    for (const entry of directories) {
      if (!entry.isDirectory()) continue
      const project = folderToProject.get(normalizeFolderName(entry.name))
      if (!project) continue

      const files = await findMediaFiles(resolve(projectMediaDirectory, entry.name))
      const items = files
        .map((filePath) => toMediaItem(filePath, project.title))
        .filter((item): item is NonNullable<typeof item> => item !== null)

      projectMedia[project.slug] = [...(projectMedia[project.slug] ?? []), ...items]
    }

    const pressFiles = await findMediaFiles(pressGalleryDirectory)
    const pressGallery = pressFiles
      .map((filePath) => toMediaItem(filePath, 'Press coverage'))
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .filter((item) => item.type === 'image')
      .map((item) => ({ ...item, projectTitle: 'Press coverage' }))

    return { projectMedia, pressGallery }
  }

  return {
    name: 'project-media-manifest',
    configResolved(config) {
      base = config.base
    },
    resolveId(id) {
      return id === projectMediaModuleId ? resolvedProjectMediaModuleId : null
    },
    async load(id) {
      if (id !== resolvedProjectMediaModuleId) return null
      const manifest = await createMediaManifest()
      return `export const projectMedia = ${JSON.stringify(manifest.projectMedia)}\nexport const pressGallery = ${JSON.stringify(manifest.pressGallery)}`
    },
    configureServer(server) {
      server.watcher.add([projectMediaDirectory, pressGalleryDirectory])
      let reloadTimer: ReturnType<typeof setTimeout> | undefined
      const reloadManifest = (changedPath: string) => {
        const absoluteChangedPath = resolve(changedPath)
        const isWatchedPath = [projectMediaDirectory, pressGalleryDirectory].some((directory) => {
          const pathFromDirectory = relative(directory, absoluteChangedPath)
          return pathFromDirectory === '' || (!pathFromDirectory.startsWith('..') && !isAbsolute(pathFromDirectory))
        })
        if (!isWatchedPath) return

        if (reloadTimer) clearTimeout(reloadTimer)
        reloadTimer = setTimeout(() => {
          const module = server.moduleGraph.getModuleById(resolvedProjectMediaModuleId)
          if (module) server.moduleGraph.invalidateModule(module)
          server.ws.send({ type: 'full-reload' })
        }, 80)
      }

      server.watcher.on('add', reloadManifest)
      server.watcher.on('unlink', reloadManifest)
      server.watcher.on('addDir', reloadManifest)
      server.watcher.on('unlinkDir', reloadManifest)
    },
  }
}

export default defineConfig({
  plugins: [createProjectMediaPlugin(), react(), tailwindcss()],
  base: isGitHubPages ? '/NPVPortfolio/' : '/',
})
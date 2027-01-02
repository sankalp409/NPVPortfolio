declare module 'virtual:project-media' {
  export const projectMedia: Record<string, import('./data/types').ProjectGalleryItem[]>
  export const pressGallery: (import('./data/types').ProjectGalleryItem & { projectTitle: string })[]
}

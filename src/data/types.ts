export type InterestCategory = 'Embedded/IoT' | 'Audio' | 'Miscellaneous'
export type ExplorationDeckId = 'embedded' | 'audio' | 'robotics'
export type FieldnoteGraphic = 'macropad' | 'filter' | 'soil' | 'solar' | 'rover' | 'audio' | 'tracking' | 'drone' | 'automation' | 'raspberry-pi' | 'verilog'

export interface Fieldnote {
  number: string
  title: string
  caption: string
  graphic: FieldnoteGraphic
}

export interface ProjectGalleryItem {
  type: 'image' | 'video'
  src: string
  alt?: string
  caption?: string
}

export interface Project {
  id: string
  slug: string
  number: string
  fieldnote: Fieldnote
  title: string
  category: string
  interestCategory: InterestCategory
  shortDescription: string
  overview: string
  status?: string
  year?: string
  caseStudyHeading?: string
  technologies: string[]
  hardware?: string[]
  software?: string[]
  problem?: string
  objective?: string
  contribution?: string
  implementation?: string
  challenges?: string
  results?: string
  limitations?: string[]
  futureWork?: string[]
  coverImage?: { src: string; alt: string; available?: boolean }
  images?: { src: string; alt: string; caption?: string; available?: boolean }[]
  schematic?: { src: string; alt: string; available?: boolean }
  technicalDiagram?: { src: string; alt: string; available?: boolean }
  videoUrl?: string
  gallery?: ProjectGalleryItem[]
  resources?: { label: string; href: string; note?: string }[]
  relatedProjects?: string[]
  specifications?: { label: string; value: string }[]
  caseStudy?: {
    title: string
    paragraphs?: string[]
    items?: string[]
    columns?: { title: string; items: string[] }[]
    subsections?: { title: string; paragraphs?: string[]; items?: string[]; afterItems?: string[] }[]
    afterItems?: string[]
    table?: { headers: [string, string] | [string, string, string]; rows: { label: string; value: string; thirdValue?: string }[] }
    afterTableParagraphs?: string[]
    afterTableItems?: string[]
    quote?: string
    links?: { label: string; href?: string; note?: string }[]
  }[]
}

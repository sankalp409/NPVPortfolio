export type InterestCategory = 'Embedded/IoT' | 'Audio' | 'Miscellaneous'
export type UpdateCategory =
  | 'Project Progress'
  | 'Research'
  | 'Achievement'
  | 'Experiment'
  | 'Learning'
  | 'General Update'

export interface Project {
  id: string
  slug: string
  number: string
  title: string
  category: string
  interestCategory: InterestCategory
  shortDescription: string
  overview: string
  featured: boolean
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
  resources?: { label: string; href: string; note?: string }[]
  relatedProjects?: string[]
  specifications?: { label: string; value: string }[]
  caseStudy?: {
    title: string
    paragraphs?: string[]
    items?: string[]
    columns?: { title: string; items: string[] }[]
    afterItems?: string[]
    table?: { headers: [string, string]; rows: { label: string; value: string }[] }
    afterTableParagraphs?: string[]
    afterTableItems?: string[]
    quote?: string
    links?: { label: string; href?: string; note?: string }[]
  }[]
}

export interface Update {
  id: string
  title: string
  date: string
  category: UpdateCategory
  summary: string
  description?: string
  relatedProject?: string
  topics?: string[]
  image?: { src: string; alt: string }
  resource?: { label: string; href: string }
  status?: string
}

import blogsJson from "@/data/blogs.json"

export type BlogCategory =
  | "AI & Agentic Systems"
  | "Future of Work"
  | "Engineering"
  | "Product & Design"
  | "Experiments"
  | "Personal Logs"

export const BLOG_CATEGORIES: ReadonlyArray<"All" | BlogCategory> = [
  "All",
  "AI & Agentic Systems",
  "Future of Work",
  "Engineering",
  "Product & Design",
  "Experiments",
  "Personal Logs",
]

export type BlogVisualKind =
  | "agentic"
  | "engineering"
  | "experiments"
  | "design"
  | "personal"
  | "ai-architecture"
  | "hiring-frontier"

export type BlogInteractiveType =
  | "agent-loop"
  | "rsc-waterfall"
  | "motion-curve"
  | "latency-chart"
  | "learning-curve"
  | "startup-tradeoffs"
  | "arch-comparison-chart"
  | "automation-progression-chart"

export type BlogDiagramKind =
  | "ai-stack"
  | "rag-pipeline"
  | "agentic-hiring"
  | "hiring-friction"
  | "intelligent-hiring-pipeline"

export type BlogAccentTone = "teal" | "lime"

export type BlogSectionBlock =
  | {
      type: "heading"
      id: string
      text: string
    }
  | {
      type: "subheading"
      id: string
      text: string
    }
  | {
      type: "paragraph"
      text: string
      strongPrefix?: string
      italic?: boolean
      bold?: boolean
    }
  | {
      type: "quote"
      text: string
      attribution?: string
    }
  | {
      type: "callout"
      title: string
      text: string
      tone?: BlogAccentTone
    }
  | {
      type: "list"
      title?: string
      ordered?: boolean
      items: Array<string | { label: string; text: string }>
    }
  | {
      type: "table"
      caption?: string
      headers: string[]
      rows: string[][]
    }
  | {
      type: "diagram"
      diagram: BlogDiagramKind
      caption?: string
    }
  | {
      type: "code"
      filename: string
      language: string
      code: string
    }
  | {
      type: "interactive"
      widget: BlogInteractiveType
      caption: string
    }

export interface RawBlogEntry {
  slug: string
  number?: string
  title: string
  subtitle?: string
  excerpt: string
  category: BlogCategory
  accent?: string
  accentTone?: BlogAccentTone
  visualKind?: BlogVisualKind
  date: string
  publishedTime?: string
  readTime: string
  featured?: boolean
  tags?: string[]
  author?: {
    name: string
    role: string
    avatar: string
  }
  metrics?: {
    label: string
    value: string
  }[]
  sections: BlogSectionBlock[]
}

export interface BlogPost {
  slug: string
  number: string
  title: string
  subtitle: string
  excerpt: string
  category: BlogCategory
  accent: string
  accentTone: BlogAccentTone
  visualKind: BlogVisualKind
  date: string
  publishedTime: string
  readTime: string
  featured: boolean
  tags: string[]
  author: {
    name: string
    role: string
    avatar: string
  }
  metrics: {
    label: string
    value: string
  }[]
  sections: BlogSectionBlock[]
}

export const PORTFOLIO_SITE_URL = "https://hello-wasim.vercel.app"

export const CATEGORY_ACCENTS: Record<
  BlogCategory,
  {
    hex: string
    tone: BlogAccentTone
    visualKind: BlogVisualKind
    chipColor: "cyan" | "lime" | "blue" | "neutral"
  }
> = {
  "AI & Agentic Systems": {
    hex: "#55D6D0",
    tone: "teal",
    visualKind: "agentic",
    chipColor: "cyan",
  },
  "Future of Work": {
    hex: "#55D6D0",
    tone: "teal",
    visualKind: "hiring-frontier",
    chipColor: "cyan",
  },
  Engineering: {
    hex: "#55D6D0",
    tone: "teal",
    visualKind: "engineering",
    chipColor: "cyan",
  },
  "Product & Design": {
    hex: "#B5E853",
    tone: "lime",
    visualKind: "design",
    chipColor: "lime",
  },
  Experiments: {
    hex: "#B5E853",
    tone: "lime",
    visualKind: "experiments",
    chipColor: "lime",
  },
  "Personal Logs": {
    hex: "#55D6D0",
    tone: "teal",
    visualKind: "personal",
    chipColor: "cyan",
  },
}

const DEFAULT_AUTHOR = {
  name: "Wasim Aktar",
  role: "Founding Engineer",
  avatar: "/profile2.jpg",
}

function toIsoDate(dateStr: string): string {
  const parsed = new Date(dateStr)
  return Number.isNaN(parsed.getTime())
    ? new Date().toISOString()
    : parsed.toISOString()
}

function normalizeBlogEntry(raw: RawBlogEntry, index: number): BlogPost {
  const categoryMeta =
    CATEGORY_ACCENTS[raw.category] ?? CATEGORY_ACCENTS["Engineering"]

  return {
    slug: raw.slug,
    number: raw.number ?? String(index + 1).padStart(2, "0"),
    title: raw.title,
    subtitle: raw.subtitle ?? raw.excerpt,
    excerpt: raw.excerpt,
    category: raw.category,
    accent: raw.accent ?? categoryMeta.hex,
    accentTone: raw.accentTone ?? categoryMeta.tone,
    visualKind: raw.visualKind ?? categoryMeta.visualKind,
    date: raw.date,
    publishedTime: raw.publishedTime ?? toIsoDate(raw.date),
    readTime: raw.readTime,
    featured: Boolean(raw.featured),
    tags: raw.tags ?? [raw.category],
    author: raw.author ?? DEFAULT_AUTHOR,
    metrics: raw.metrics ?? [],
    sections: raw.sections ?? [],
  }
}

export const BLOG_POSTS: BlogPost[] = (blogsJson as RawBlogEntry[]).map(
  normalizeBlogEntry
)

export function getAllPosts(): BlogPost[] {
  return BLOG_POSTS
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export function getAdjacentPosts(slug: string): {
  previous: BlogPost | null
  next: BlogPost | null
} {
  const index = BLOG_POSTS.findIndex((post) => post.slug === slug)
  if (index === -1) return { previous: null, next: null }
  return {
    previous: index > 0 ? BLOG_POSTS[index - 1] : null,
    next: index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null,
  }
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  )
  const others = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category !== post.category
  )
  return [...sameCategory, ...others].slice(0, limit)
}

export function getFeaturedPosts(limit = 4): BlogPost[] {
  const featured = BLOG_POSTS.filter((p) => p.featured)
  const rest = BLOG_POSTS.filter((p) => !p.featured)
  return [...featured, ...rest].slice(0, limit)
}

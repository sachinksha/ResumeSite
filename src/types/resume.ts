// The shape of the CV shown on this site. The content itself lives in src/data/resume.ts.

export interface Contact {
  email: string
  linkedIn: string
  github: string
}

export interface JobSearch {
  open: boolean
  /** The badge, e.g. "Open to new roles". */
  status: string
  /** Shown after the status, e.g. "Available now". */
  availability: string
  /** One line on what you're looking for. */
  pitch: string
  /** Subject line for the "Get in touch" email. */
  emailSubject: string
}

export interface Person {
  name: string
  /** Path under public/, e.g. "/resume-photo.jpeg". */
  photo: string
  /** One line under the name, e.g. "Payments Frontend Lead | Checkout UI at Scale". */
  headline: string
  location: string
  nationality: string
  relocation: string
  /** e.g. "B.E. Computer Science" */
  education: string
  /** e.g. "16+ years" */
  experience: string
  /** The ready-made CV to download, a path under public/. */
  cvDocument: string
  contact: Contact
  /** The "looking for work" banner. Set open to false to hide it everywhere. */
  jobSearch: JobSearch
}

/** A headline number, e.g. { value: "9.8M+", label: "EMI cardholders enabled at checkout" }. */
export interface KeyMetric {
  value: string
  label: string
}

/** A group of technologies, e.g. { group: "Frontend", items: ["React", "TypeScript"] }. */
export interface SkillGroup {
  group: string
  items: string[]
}

/** A bullet, with optional sub-points (outcomes) under it. */
export interface Highlight {
  text: string
  points?: string[]
}

export interface Job {
  company: string
  title: string
  location: string
  /** e.g. "Aug 2015" */
  from: string
  /** e.g. "Jan 2024", or "Present" */
  to: string
  techStack: string[]
  highlights: Highlight[]
}

export interface Education {
  degree: string
  college: string
  location: string
  year: string
}

export interface Language {
  name: string
  proficiency: string
}

export interface Project {
  name: string
  description: string
  link: string
  /** Source code, when different from the link. */
  source?: string
  /** The app's id in game-telemetry, to show live play numbers. */
  statsApp?: string
  /** The id of its page at /projects/<id> (src/data/projects.ts), when it has one. */
  page?: string
  /** A website built for a client, listed apart from my own projects. */
  client?: boolean
}

export interface Interest {
  name: string
  description?: string
}

export interface PersonalDetail {
  label: string
  value: string
}

export interface Resume {
  person: Person
  profile: string[]
  keyMetrics: KeyMetric[]
  expertise: string[]
  technicalSkills: SkillGroup[]
  experience: Job[]
  education: Education[]
  languages: Language[]
  projects: Project[]
  interests: Interest[]
  personalDetails: PersonalDetail[]
  /** ISO date, shown at the bottom. */
  lastUpdated: string
}

export interface PersonalInfo {
  firstName: string
  lastName: string
  gender: string
  photo: string | null
  dateOfBirth: string
  age: number | null
  designation: string
  /** One line under the name, e.g. "Payments Frontend Lead | Checkout UI at Scale". */
  headline: string
  nationality: string
  /** E.g. "Open to Relocate to the UAE (Dubai / Abu Dhabi)". */
  relocation: string
  /** Path or URL of a ready-made CV document to download, e.g. "/Sachin_Kiran_Shah_CV.pdf". */
  cvDocument: string
  highestEducation: string
  totalExperience: string
  noticePeriod: string
  introduction: string
  address: string
  addressSummary: string
  email: string
  phone: string
  linkedIn: string
  github: string
  maritalStatus: string
}

export interface WorkExperience {
  company: string
  designation: string
  techStack: string[]
  duration: string
  role: string
  location: string
  aboutCompany: string
  impactSummary: string
  highlights: Highlight[]
  from: string
  to: string
  isPresent: boolean
}

/** A bullet, with optional sub-points (outcomes) under it. */
export interface Highlight {
  text: string
  points: string[]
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

export interface Education {
  degree: string
  college: string
  location: string
  passed: string
}

export interface Skill {
  name: string
}

export interface Language {
  name: string
  proficiency: string
}

export interface Achievement {
  name: string
  description: string
}

export interface Project {
  name: string
  description: string
  link?: string
  /** Source code, when different from the link. */
  source?: string
  /** The app's id in game-telemetry, to show live play numbers. */
  statsApp?: string
}

export interface Interest {
  name: string
  description: string
}

export interface ResumeData {
  personalInfo: PersonalInfo
  /** Professional profile, as bullets. Falls back to the introduction when empty. */
  profile: string[]
  keyMetrics: KeyMetric[]
  expertise: string[]
  technicalSkills: SkillGroup[]
  workExperience: WorkExperience[]
  topSkills: Skill[]
  education: Education[]
  languages: Language[]
  achievements: Achievement[]
  sideProjects: Project[]
  otherInterests: Interest[]
  lastUpdated: string
}

export const defaultResumeData: ResumeData = {
  personalInfo: {
    firstName: '',
    lastName: '',
    gender: '',
    photo: null,
    dateOfBirth: '',
    age: null,
    designation: '',
    headline: '',
    nationality: '',
    relocation: '',
    cvDocument: '',
    highestEducation: '',
    totalExperience: '',
    noticePeriod: '',
    introduction: '',
    address: '',
    addressSummary: '',
    email: '',
    phone: '',
    linkedIn: '',
    github: '',
    maritalStatus: '',
  },
  profile: [],
  keyMetrics: [],
  expertise: [],
  technicalSkills: [],
  workExperience: [],
  topSkills: [],
  education: [],
  languages: [],
  achievements: [],
  sideProjects: [],
  otherInterests: [],
  lastUpdated: '',
}

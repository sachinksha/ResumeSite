import * as XLSX from 'xlsx'
import type { Highlight, ResumeData } from '../types/resume'

/** One highlight per line; its sub-points follow, each starting with "- " (what the parser reads back). */
function formatHighlights(highlights: Highlight[]): string {
  return highlights.flatMap(h => [h.text, ...h.points.map(p => `- ${p}`)]).join('\n')
}

/** The sheets for the profile-style CV: profile bullets, headline numbers, expertise and grouped skills. */
function appendProfileSheets(wb: XLSX.WorkBook, data: Pick<ResumeData, 'profile' | 'keyMetrics' | 'expertise' | 'technicalSkills'>): void {
  const add = (name: string, rows: string[][]) => XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), name)
  add('Profile', [['Point'], ...data.profile.map(p => [p])])
  add('Key Metrics', [['Value', 'Label'], ...data.keyMetrics.map(m => [m.value, m.label])])
  add('Expertise', [['Area'], ...data.expertise.map(a => [a])])
  add('Technical Skills', [['Group', 'Items'], ...data.technicalSkills.map(g => [g.group, g.items.join(', ')])])
}

export function exportTemplate(): void {
  const wb = XLSX.utils.book_new()

  const personalInfoSheet = XLSX.utils.aoa_to_sheet([
    ['Field', 'Value'],
    ['First Name', ''],
    ['Last Name', ''],
    ['Gender', ''],
    ['Photo', ''],
    ['Date of Birth', ''],
    ['Age', ''],
    ['Designation', ''],
    ['Headline', ''],
    ['Nationality', ''],
    ['Relocation', ''],
    ['CV Document', ''],
    ['Highest Education', ''],
    ['Total Experience', ''],
    ['Notice Period', ''],
    ['Introduction', ''],
    ['Address', ''],
    ['Address Summary', ''],
    ['Email', ''],
    ['Phone', ''],
    ['LinkedIn', ''],
    ['Github', ''],
    ['Marital Status', ''],
  ])
  XLSX.utils.book_append_sheet(wb, personalInfoSheet, 'Personal Info')
  appendProfileSheets(wb, { profile: [], keyMetrics: [], expertise: [], technicalSkills: [] })

  const experienceSheet = XLSX.utils.aoa_to_sheet([
    ['Company', 'Designation', 'Tech Stack', 'Role', 'Location', 'About Company', 'Impact Summary', 'Highlights', 'From', 'To', 'Present'],
    ['Example Corp', 'Senior Engineer', 'React, TypeScript', 'Led platform modernization and delivery', 'Remote', 'High-growth product company', 'Delivered a more reliable platform that improved the delivery experience for cross-functional teams.', 'Led migration to a modern stack, resulting in:\n- 35% more reliable releases\n- Faster onboarding for new team members\nMentored 5 engineers', 'Jan 2022', 'Present', 'Yes'],
  ])
  XLSX.utils.book_append_sheet(wb, experienceSheet, 'Work Experience')

  const skillsSheet = XLSX.utils.aoa_to_sheet([
    ['Skill'],
  ])
  XLSX.utils.book_append_sheet(wb, skillsSheet, 'Skills')

  const educationSheet = XLSX.utils.aoa_to_sheet([
    ['Degree', 'College', 'Location', 'Passed'],
  ])
  XLSX.utils.book_append_sheet(wb, educationSheet, 'Education')

  const languagesSheet = XLSX.utils.aoa_to_sheet([
    ['Language', 'Proficiency'],
  ])
  XLSX.utils.book_append_sheet(wb, languagesSheet, 'Languages')

  const achievementsSheet = XLSX.utils.aoa_to_sheet([
    ['Achievement', 'Description'],
  ])
  XLSX.utils.book_append_sheet(wb, achievementsSheet, 'Achievements')

  const projectsSheet = XLSX.utils.aoa_to_sheet([
    ['Project', 'Description', 'Link', 'Source', 'Stats'],
  ])
  XLSX.utils.book_append_sheet(wb, projectsSheet, 'Projects')

  const interestsSheet = XLSX.utils.aoa_to_sheet([
    ['Interest', 'Description'],
  ])
  XLSX.utils.book_append_sheet(wb, interestsSheet, 'Interests')

  XLSX.writeFile(wb, 'Resume-Template.xlsx')
}

export function exportResumeToExcel(data: ResumeData): void {
  const wb = XLSX.utils.book_new()

  const personalInfoData: string[][] = [
    ['Field', 'Value'],
    ['First Name', data.personalInfo.firstName],
    ['Last Name', data.personalInfo.lastName],
    ['Gender', data.personalInfo.gender],
    ['Photo', data.personalInfo.photo ?? ''],
    ['Date of Birth', data.personalInfo.dateOfBirth],
    ['Age', data.personalInfo.age?.toString() ?? ''],
    ['Designation', data.personalInfo.designation],
    ['Headline', data.personalInfo.headline],
    ['Nationality', data.personalInfo.nationality],
    ['Relocation', data.personalInfo.relocation],
    ['CV Document', data.personalInfo.cvDocument],
    ['Highest Education', data.personalInfo.highestEducation],
    ['Total Experience', data.personalInfo.totalExperience],
    ['Notice Period', data.personalInfo.noticePeriod],
    ['Introduction', data.personalInfo.introduction],
    ['Address', data.personalInfo.address],
    ['Address Summary', data.personalInfo.addressSummary],
    ['Email', data.personalInfo.email],
    ['Phone', data.personalInfo.phone],
    ['LinkedIn', data.personalInfo.linkedIn],
    ['Github', data.personalInfo.github],
    ['Marital Status', data.personalInfo.maritalStatus],
  ]
  const personalInfoSheet = XLSX.utils.aoa_to_sheet(personalInfoData)
  XLSX.utils.book_append_sheet(wb, personalInfoSheet, 'Personal Info')
  appendProfileSheets(wb, data)

  const experienceData: string[][] = [
    ['Company', 'Designation', 'Tech Stack', 'Role', 'Location', 'About Company', 'Impact Summary', 'Highlights', 'From', 'To', 'Present'],
    ...data.workExperience.map(exp => [
      exp.company,
      exp.designation,
      exp.techStack.join(', '),
      exp.role,
      exp.location,
      exp.aboutCompany,
      exp.impactSummary,
      formatHighlights(exp.highlights),
      exp.from,
      exp.to,
      exp.isPresent ? 'Yes' : 'No',
    ]),
  ]
  const experienceSheet = XLSX.utils.aoa_to_sheet(experienceData)
  XLSX.utils.book_append_sheet(wb, experienceSheet, 'Work Experience')

  const skillsData: string[][] = [
    ['Skill'],
    ...data.topSkills.map(s => [s.name]),
  ]
  const skillsSheet = XLSX.utils.aoa_to_sheet(skillsData)
  XLSX.utils.book_append_sheet(wb, skillsSheet, 'Skills')

  const educationData: string[][] = [
    ['Degree', 'College', 'Location', 'Passed'],
    ...data.education.map(e => [e.degree, e.college, e.location, e.passed]),
  ]
  const educationSheet = XLSX.utils.aoa_to_sheet(educationData)
  XLSX.utils.book_append_sheet(wb, educationSheet, 'Education')

  const languagesData: string[][] = [
    ['Language', 'Proficiency'],
    ...data.languages.map(l => [l.name, l.proficiency]),
  ]
  const languagesSheet = XLSX.utils.aoa_to_sheet(languagesData)
  XLSX.utils.book_append_sheet(wb, languagesSheet, 'Languages')

  const achievementsData: string[][] = [
    ['Achievement', 'Description'],
    ...data.achievements.map(a => [a.name, a.description]),
  ]
  const achievementsSheet = XLSX.utils.aoa_to_sheet(achievementsData)
  XLSX.utils.book_append_sheet(wb, achievementsSheet, 'Achievements')

  const projectsData: string[][] = [
    ['Project', 'Description', 'Link', 'Source', 'Stats'],
    ...data.sideProjects.map(p => [p.name, p.description, p.link ?? '', p.source ?? '', p.statsApp ?? '']),
  ]
  const projectsSheet = XLSX.utils.aoa_to_sheet(projectsData)
  XLSX.utils.book_append_sheet(wb, projectsSheet, 'Projects')

  const interestsData: string[][] = [
    ['Interest', 'Description'],
    ...data.otherInterests.map(i => [i.name, i.description]),
  ]
  const interestsSheet = XLSX.utils.aoa_to_sheet(interestsData)
  XLSX.utils.book_append_sheet(wb, interestsSheet, 'Interests')

  XLSX.writeFile(wb, 'Resume-Data.xlsx')
}

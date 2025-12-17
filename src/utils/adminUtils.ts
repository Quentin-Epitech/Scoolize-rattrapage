export function isSuperAdmin(email: string | undefined | null): boolean {
  if (!email) return false
  return email.toLowerCase().trim() === 'admin@parcoursup.fr'
}


export function extractSchoolNameFromEmail(email: string | undefined | null): string | null {
  if (!email) return null
  
  if (!email.includes('@parcoursup.fr')) return null

  const schoolName = email.split('@')[0].toLowerCase().trim()
  
  if (schoolName === 'admin') return null
  
  return schoolName || null
}


export function isSchoolAdmin(email: string | undefined | null): boolean {
  if (!email) return false
  

  if (!email.includes('@parcoursup.fr')) return false
  
  return true
}


export function normalizeSchoolName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') 
    .replace(/\s+/g, '') 
    .replace(/[^a-z0-9]/g, '') 
    .trim()
}


export function schoolNameMatches(schoolName: string, adminSchoolName: string): boolean {
  const normalizedSchool = normalizeSchoolName(schoolName)
  const normalizedAdmin = normalizeSchoolName(adminSchoolName)
  
  
  if (normalizedSchool === normalizedAdmin) return true
  
  
  if (normalizedSchool.includes(normalizedAdmin) || normalizedAdmin.includes(normalizedSchool)) {
    return true
  }
  
  return false
}


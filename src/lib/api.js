// Mock API. There is no back end yet, so data comes from mock.json and the
// student's own changes are kept in localStorage.
//
// Demo switch: add ?state=<name> to any URL to show a state on purpose.
//   loading  - request never finishes (shows skeletons)
//   empty    - list comes back empty
//   error    - server error
//   offline  - no internet (S-11 shows the cached copy)
//   duplicate- S-07 says you already applied
import data from '../data/mock.json'

const KEY = 'crm.applications'
const KEY_APPLICANTS = 'crm.applicants'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
export const demoState = () => new URLSearchParams(window.location.search).get('state')

export class ApiError extends Error {
  constructor(kind, message) { super(message); this.kind = kind }
}

function read(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked: keep in memory only */ }
}

async function network(ms = 900) {
  const s = demoState()
  if (s === 'loading') await new Promise(() => {})
  await wait(ms)
  if (s === 'offline' || !navigator.onLine) throw new ApiError('offline', 'No internet connection.')
  if (s === 'error') throw new ApiError('server', 'Server error.')
}

export const getStudent = () => data.student
export const getProject = (id) => data.projects.find((p) => p.id === id)

export function getApplications() { return read(KEY, data.applications) }

export async function fetchApplications() {
  try {
    await network()
  } catch (e) {
    if (e.kind === 'offline') {
      // Offline: give back the last saved copy so the student can still see statuses.
      const cached = getApplications()
      return { items: cached, cached: true, cachedAt: '10:42 AM today' }
    }
    throw e
  }
  if (demoState() === 'empty') return { items: [], cached: false }
  return { items: getApplications(), cached: false }
}

export async function submitApplication(projectId, statement) {
  await network(1200)
  const list = getApplications()
  if (demoState() === 'duplicate' || list.some((a) => a.projectId === projectId && a.status !== 'Withdrawn')) {
    throw new ApiError('duplicate', 'You have already applied to this project.')
  }
  const today = new Date()
  const fmt = today.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  const app = {
    id: 'a' + Date.now(), projectId, statement, status: 'Submitted',
    appliedOn: today.toISOString().slice(0, 10), updatedAgo: 'just now',
    history: [{ step: 'Submitted', date: fmt }],
  }
  write(KEY, [app, ...list])
  return app
}

export async function withdrawApplication(id) {
  await network(700)
  const list = getApplications().map((a) => (a.id === id ? { ...a, status: 'Withdrawn', updatedAgo: 'just now' } : a))
  write(KEY, list)
}
export function restoreApplication(id) {
  const list = getApplications().map((a) => (a.id === id ? { ...a, status: 'Submitted' } : a))
  write(KEY, list)
}

export async function fetchApplicants(projectId) {
  await network()
  if (demoState() === 'empty') return []
  return read(KEY_APPLICANTS, data.applicants)
}
export async function setApplicantStatus(id, status) {
  await network(500)
  const list = read(KEY_APPLICANTS, data.applicants).map((a) => (a.id === id ? { ...a, status } : a))
  write(KEY_APPLICANTS, list)
  return list
}

export const countWords = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0)

// Skill match used on S-07 and S-13: how many required skills the student has.
export function matchSkills(have, need) {
  const matched = need.filter((s) => have.includes(s))
  return { matched, missing: need.filter((s) => !have.includes(s)), all: matched.length === need.length }
}

// ---------- Faculty side (Member 4: S-08, S-09, S-12) ----------
const KEY_POSTINGS = 'crm.postings'
export const getPostings = () => read(KEY_POSTINGS, data.postings)
export const getPosting = (id) => getPostings().find((p) => p.id === id)
export const skillOptions = data.skillOptions

export async function fetchPostings() {
  try {
    await network()
  } catch (e) {
    if (e.kind === 'offline') return { items: getPostings(), cached: true, cachedAt: '9:15 AM' }
    throw e
  }
  if (demoState() === 'empty') return { items: [], cached: false }
  return { items: getPostings(), cached: false }
}

// Same rules as the form, checked again "on the server" (never trust the app alone).
export function validatePosting(f) {
  const e = {}
  if (!f.title || f.title.trim().length < 5) e.title = 'Enter a project title (at least 5 characters).'
  if (countWords(f.scope || '') < 30) e.scope = `Describe the scope in at least 30 words (${countWords(f.scope || '')} so far).`
  if (!f.skills || f.skills.length === 0) e.skills = 'Add at least one required skill so students can be matched.'
  const g = parseFloat(f.minGpa)
  if (f.minGpa === '' || isNaN(g) || g < 0 || g > 4) e.minGpa = 'Enter a CGPA between 0.0 and 4.0.'
  const h = parseInt(f.hours, 10)
  if (f.hours === '' || isNaN(h) || h < 1 || h > 20) e.hours = 'Enter weekly hours between 1 and 20.'
  if (!f.duration) e.duration = 'Choose how long the project runs.'
  return e
}

function upsert(posting) {
  const list = getPostings().filter((p) => p.id !== posting.id)
  write(KEY_POSTINGS, [posting, ...list])
}

export async function publishPosting(form) {
  if (demoState() === 'session') { await wait(800); throw new ApiError('session', 'Session expired.') }
  await network(1200)
  const errors = validatePosting(form)
  if (Object.keys(errors).length) throw Object.assign(new ApiError('invalid', 'Invalid'), { errors })
  const posting = { ...form, id: form.id || 'p' + Date.now(), department: 'Computer Science', status: 'Active', applicants: form.applicants || 0, meetAll: form.meetAll || 0, updated: 'Published just now' }
  upsert(posting)
  return posting
}

// Drafts are saved on the phone first, so they survive no internet.
export function saveDraft(form) {
  const posting = { ...form, id: form.id || 'p' + Date.now(), department: 'Computer Science', status: 'Draft', applicants: 0, meetAll: 0, updated: 'Saved just now' }
  upsert(posting)
  return posting
}

export async function setPostingStatus(id, status) {
  await network(500)
  const p = getPosting(id)
  upsert({ ...p, status, updated: status === 'Closed' ? 'Closed just now' : 'Reopened just now' })
}

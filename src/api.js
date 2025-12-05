const API_BASE = import.meta.env.VITE_API_BASE || 'https://dynamixnetworks-project-name-backend.onrender.com'


export async function fetchQuestions({ category='Any', difficulty='Any', limit=10 } = {}){
const url = new URL(API_BASE + '/api/questions')
url.searchParams.set('category', category)
url.searchParams.set('difficulty', difficulty)
url.searchParams.set('limit', limit)
const res = await fetch(url.toString())
if (!res.ok) throw new Error('Failed to fetch')
const json = await res.json()
// backend returns { questions: [...] } or [...]
return json.questions || json
}
import api from './api'

export async function generate(prompt: string){
  const r = await api.post('/gemini/generate', { prompt })
  return r.data
}

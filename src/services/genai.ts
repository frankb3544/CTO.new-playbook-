import { GoogleGenAI } from '@google/genai'

const API_KEY = import.meta.env.VITE_GOOGLE_GENAI_API_KEY || ''

// Initialize client if key is present
const client = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null

interface GenAIResponse {
  text: string
  // Add other fields as needed
}

export const generateContent = async (
  prompt: string,
  modelName: string = 'gemini-1.5-flash'
): Promise<GenAIResponse> => {
  if (!client) {
    throw new Error('Google GenAI API key not configured')
  }

  // Timeout guard
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(new Error('Request timed out after 30s'))
    }, 30000)
  })

  try {
    const resultPromise = client.models.generateContent({
      model: modelName,
      contents: [{ parts: [{ text: prompt }] }],
    })
    
    const result = await Promise.race([resultPromise, timeoutPromise])
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const text = (result as any).text ? (result as any).text() : JSON.stringify(result)
    
    return { text }
  } catch (error) {
    console.error('GenAI Error:', error)
    throw error
  }
}

// Hook placeholder for progressive status
export const useGenAIStatus = () => {
  // TODO: Implement progressive status (streaming, etc)
  return {
    status: 'idle', // idle, loading, streaming, completed, error
    progress: 0,
  }
}

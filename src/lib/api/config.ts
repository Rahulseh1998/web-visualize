// API Configuration and Key Management

export const getApiKey = (provider: 'gemini' | 'claude' | 'imagen'): string | null => {
  const keyMap = {
    gemini: 'gemini_api_key',
    claude: 'claude_api_key',
    imagen: 'imagen_api_key',
  }

  return localStorage.getItem(keyMap[provider])
}

export const hasApiKey = (provider: 'gemini' | 'claude' | 'imagen'): boolean => {
  return !!getApiKey(provider)
}

export const getAvailableAIProvider = (): 'gemini' | 'claude' | null => {
  if (hasApiKey('gemini')) return 'gemini'
  if (hasApiKey('claude')) return 'claude'
  return null
}

export const clearApiKeys = () => {
  localStorage.removeItem('gemini_api_key')
  localStorage.removeItem('claude_api_key')
  localStorage.removeItem('imagen_api_key')
}

export interface WeatherData {
  temp: number
  feels_like: number
  temp_min: number
  temp_max: number
  humidity: number
  condition: string
  description: string
  icon: string
  windSpeed: number
  city: string
}

/**
 * Get current weather for a location using OpenWeatherMap API
 */
export async function getCurrentWeather(
  city: string,
  country?: string
): Promise<WeatherData> {
  const apiKey = process.env.OPENWEATHER_API_KEY

  if (!apiKey) {
    console.warn('OpenWeatherMap API key not configured, using mock data')
    return getMockWeather()
  }

  try {
    const location = country ? `${city},${country}` : city
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      location
    )}&appid=${apiKey}&units=imperial`

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`)
    }

    const data = await response.json()

    return {
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      temp_min: Math.round(data.main.temp_min),
      temp_max: Math.round(data.main.temp_max),
      humidity: data.main.humidity,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      windSpeed: Math.round(data.wind.speed),
      city: data.name,
    }
  } catch (error) {
    console.error('Weather API error:', error)
    return getMockWeather()
  }
}

/**
 * Get weather by coordinates (latitude, longitude)
 */
export async function getWeatherByCoords(
  lat: number,
  lon: number
): Promise<WeatherData> {
  const apiKey = process.env.OPENWEATHER_API_KEY

  if (!apiKey) {
    return getMockWeather()
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`)
    }

    const data = await response.json()

    return {
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      temp_min: Math.round(data.main.temp_min),
      temp_max: Math.round(data.main.temp_max),
      humidity: data.main.humidity,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      windSpeed: Math.round(data.wind.speed),
      city: data.name,
    }
  } catch (error) {
    console.error('Weather API error:', error)
    return getMockWeather()
  }
}

/**
 * Get weather icon URL
 */
export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`
}

/**
 * Get weather emoji based on condition
 */
export function getWeatherEmoji(condition: string): string {
  const emojiMap: Record<string, string> = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Fog: '🌫️',
    Haze: '🌫️',
  }

  return emojiMap[condition] || '🌤️'
}

/**
 * Get clothing suggestion based on temperature
 */
export function getClothingSuggestion(temp: number): string {
  if (temp >= 80) {
    return 'Light, breathable fabrics recommended'
  } else if (temp >= 70) {
    return 'Comfortable warm weather attire'
  } else if (temp >= 60) {
    return 'Light jacket or sweater recommended'
  } else if (temp >= 50) {
    return 'Jacket or cardigan recommended'
  } else if (temp >= 40) {
    return 'Warm layers and coat recommended'
  } else {
    return 'Heavy coat and warm layers essential'
  }
}

/**
 * Mock weather data for development/fallback
 */
function getMockWeather(): WeatherData {
  return {
    temp: 72,
    feels_like: 70,
    temp_min: 68,
    temp_max: 75,
    humidity: 60,
    condition: 'Clear',
    description: 'clear sky',
    icon: '01d',
    windSpeed: 5,
    city: 'San Francisco',
  }
}

/**
 * Check if Weather API is configured
 */
export function isWeatherAPIConfigured(): boolean {
  return !!process.env.OPENWEATHER_API_KEY
}

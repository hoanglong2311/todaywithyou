export interface MenuItem {
  id: string
  category: 'small-plates' | 'big-plates' | 'sweets'
  name: string
  description: string
  price: number
  dietary?: string[] // e.g., ['v', 'gf']
}

export interface WineItem {
  id: string
  category: 'by-glass' | 'bubbles' | 'white' | 'red' | 'skin-contact'
  name: string
  region: string
  grape: string
  vintage: string
  price: number
  glassPrice?: number
}

export interface Event {
  id: string
  slug: string
  title: string
  date: string
  description: string
  image: string
  content?: string
}

export interface ContactFormData {
  firstName: string
  lastName: string
  phone?: string
  email: string
  message: string
}

export interface NavigationItem {
  label: string
  href: string
  external?: boolean
}
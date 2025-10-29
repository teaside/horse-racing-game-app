import type { Horse } from './horse'

// Race and Round interfaces
export interface Round {
  id: number
  distance: number
  horses: Horse[]
  results: string[]
}

export interface RoundData {
  id: number
  distance: number
  items: string[]
}

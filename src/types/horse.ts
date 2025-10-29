// Horse interface definitions

export interface Horse {
  id: number
  name: string
  color: string
  position: number
  speedCondition: number
  finished: boolean
  place: number | null
}

// Alternative Horse interface for different contexts
export interface HorseBasic {
  id: number
  name: string
  color: string
  condition: number
}

// Horse interface for track display
export interface HorseTrack {
  id: number
  name: string
  position: number
}

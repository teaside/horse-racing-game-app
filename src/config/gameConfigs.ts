export interface GameConfig {
  totalHorses: number
  horsesPerRound: number
  roundsDistances: number[]
  raceSpeed: number
  horseWidth: {
    desktop: number
    mobile: number
  }
}

// Base configuration (standard game)
export const defaultConfig: GameConfig = {
  totalHorses: 20,
  horsesPerRound: 10,
  roundsDistances: [1200, 1400, 1600, 1800, 2000, 2200],
  raceSpeed: 5,
  horseWidth: {
    desktop: 120,
    mobile: 100,
  },
}

// Quick race with fewer horses
export const quickRaceConfig: GameConfig = {
  totalHorses: 12,
  horsesPerRound: 6,
  roundsDistances: [1000, 1200, 1400],
  raceSpeed: 8,
  horseWidth: {
    desktop: 100,
    mobile: 80,
  },
}

// Long game with more horses
export const championshipConfig: GameConfig = {
  totalHorses: 30,
  horsesPerRound: 12,
  roundsDistances: [1200, 1400, 1600, 1800, 2000, 2200, 2400],
  raceSpeed: 4,
  horseWidth: {
    desktop: 120,
    mobile: 100,
  },
}

// Sprint configuration
export const sprintConfig: GameConfig = {
  totalHorses: 15,
  horsesPerRound: 8,
  roundsDistances: [600, 800, 1000, 1200],
  raceSpeed: 10,
  horseWidth: {
    desktop: 110,
    mobile: 90,
  },
}

// Extreme configuration
export const extremeConfig: GameConfig = {
  totalHorses: 50,
  horsesPerRound: 15,
  roundsDistances: [1600, 1800, 2000, 2200, 2400, 2600, 2800],
  raceSpeed: 3,
  horseWidth: {
    desktop: 130,
    mobile: 110,
  },
}

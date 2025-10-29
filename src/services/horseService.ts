import { getRandomColor } from '@/components/utils'
import { getUniqueHorseNames } from '@/components/horseNameGenerator'
import type { Horse } from '@/types'
import type { GameConfig } from '@/config/gameConfigs'

export class HorseService {
  /**
   * Generates array of horses based on configuration
   */
  static generateHorses(config: GameConfig): Horse[] {
    const uniqueHorseNames = getUniqueHorseNames(config.totalHorses)

    return Array.from({ length: config.totalHorses }, (_, i) => ({
      id: i + 1,
      name: uniqueHorseNames[i] as string,
      color: getRandomColor(),
      position: 0,
      speedCondition: Math.floor(Math.random() * 100) + 1,
      finished: false,
      place: null,
    }))
  }

  /**
   * Get random horses from list
   */
  static getRandomHorses(horses: Horse[], count: number): Horse[] {
    try {
      const shuffled = [...horses].sort(() => 0.5 - Math.random())
      return shuffled.slice(0, count)
    } catch (error) {
      console.error('Error getting random horses:', error)
      return []
    }
  }

  /**
   * Reset horse state for new race
   */
  static resetHorsesForRace(horses: Horse[]): Horse[] {
    return horses.map((horse) => ({
      ...horse,
      position: 0,
      finished: false,
      place: null,
    }))
  }

  /**
   * Update horse position
   */
  static updateHorsePosition(horse: Horse, raceSpeed: number): Horse {
    if (!horse.finished) {
      const newPosition = horse.position + (raceSpeed + horse.speedCondition / 10) / 2
      return {
        ...horse,
        position: newPosition,
      }
    }
    return horse
  }

  /**
   * Check if horse finished
   */
  static checkHorseFinish(horse: Horse, finishLine: number): Horse {
    if (horse.position >= finishLine && !horse.finished) {
      return {
        ...horse,
        finished: true,
      }
    }
    return horse
  }

  /**
   * Sort horses by race results
   */
  static sortHorsesByResults(horses: Horse[]): Horse[] {
    return [...horses].sort((a, b) => b.speedCondition - a.speedCondition)
  }

  /**
   * Assign places to horses
   */
  static assignPlaces(horses: Horse[]): Horse[] {
    const sortedHorses = this.sortHorsesByResults(horses)
    return sortedHorses.map((horse, index) => ({
      ...horse,
      place: index + 1,
    }))
  }
}

import type { Horse, Round } from '@/types'
import type { GameConfig } from '@/config/gameConfigs'
import { HorseService } from './horseService'

export class ScheduleService {
  /**
   * Generates race schedule based on configuration and horse list
   */
  static generateRaceSchedule(horses: Horse[], config: GameConfig): Round[] {
    try {
      return config.roundsDistances.map((distance, index) => ({
        id: index + 1,
        distance,
        horses: [],
        results: [],
      }))
    } catch (error) {
      console.error('Error generating race schedule:', error)
      return []
    }
  }

  /**
   * Populates schedule with random horses for each round
   */
  static populateRaceSchedule(
    raceSchedule: Round[],
    horses: Horse[],
    horsesPerRound: number,
  ): Round[] {
    try {
      return raceSchedule.map((round) => {
        // Get random horses and reset their positions
        const randomHorses = HorseService.getRandomHorses(horses, horsesPerRound)
        const resetHorses = HorseService.resetHorsesForRace(randomHorses)

        return {
          ...round,
          horses: resetHorses,
          results: [],
        }
      })
    } catch (error) {
      console.error('Error populating race schedule:', error)
      return raceSchedule
    }
  }

  /**
   * Creates new complete schedule with horses
   */
  static createNewProgram(horses: Horse[], config: GameConfig): Round[] {
    try {
      const emptySchedule = this.generateRaceSchedule(horses, config)
      return this.populateRaceSchedule(emptySchedule, horses, config.horsesPerRound)
    } catch (error) {
      console.error('Error creating new program:', error)
      return []
    }
  }

  /**
   * Resets schedule (clears horses and results)
   */
  static resetSchedule(raceSchedule: Round[]): Round[] {
    try {
      return raceSchedule.map((round) => ({
        ...round,
        horses: [],
        results: [],
      }))
    } catch (error) {
      console.error('Error resetting schedule:', error)
      return raceSchedule
    }
  }

  /**
   * Checks if schedule has horses
   */
  static hasRaceSchedule(raceSchedule: Round[]): boolean {
    return raceSchedule.some((round) => round.horses.length > 0)
  }

  /**
   * Checks if schedule has results
   */
  static hasResults(raceSchedule: Round[]): boolean {
    return raceSchedule.some((round) => round.results.length > 0)
  }

  /**
   * Checks if all races are finished
   */
  static allRacesFinished(raceSchedule: Round[], currentRound: number): boolean {
    return (
      currentRound >= raceSchedule.length && raceSchedule.every((round) => round.results.length > 0)
    )
  }
}

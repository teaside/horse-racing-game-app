/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import HorseRacing from '../components/HorseRacing.vue'
import { ConfigService } from '../services/configService'
import { HorseService } from '../services/horseService'
import type { Horse, Round } from '../types'

// Mock DOM methods
Object.defineProperty(document, 'querySelector', {
  value: vi.fn(() => ({
    clientWidth: 800,
  })),
  writable: true,
})

// Mock window.innerWidth
Object.defineProperty(window, 'innerWidth', {
  value: 1200,
  writable: true,
})

describe('Horse Racing Game', () => {
  let wrapper: ReturnType<typeof mount>
  let mockHorses: Horse[]

  beforeEach(() => {
    // Generate mock horses
    const config = ConfigService.getConfig('default')
    mockHorses = HorseService.generateHorses(config)

    // Mock DOM for each test
    Object.defineProperty(document, 'querySelector', {
      value: vi.fn(() => ({
        clientWidth: 800,
      })),
      writable: true,
    })
  })

  describe('Generate program', () => {
    it('should generate race program when Generate Program button is clicked', async () => {
      const config = ConfigService.getConfig('default')

      wrapper = mount(HorseRacing, {
        props: {
          config,
          horses: mockHorses,
        },
      })

      // Initially no program should be displayed
      expect(wrapper.find('[data-testid="race-info"]').exists()).toBe(true)

      // Click Generate Program button
      const generateBtn = wrapper.find('[data-testid="generate-new-program-btn"]')
      expect(generateBtn.exists()).toBe(true)

      await generateBtn.trigger('click')

      // Wait for next tick to allow reactive updates
      await wrapper.vm.$nextTick()

      // Check that program items are now displayed
      const programHorses = wrapper.findAll('[data-testid="program-horse"]')
      expect(programHorses.length).toBeGreaterThan(0)

      // Verify that horses are assigned to rounds
      const raceSchedule = (wrapper.vm as any).raceSchedule
      expect(raceSchedule).toBeDefined()
      expect(raceSchedule.length).toBe(config.roundsDistances.length)

      raceSchedule.forEach((round: Round) => {
        expect(round.horses.length).toBe(config.horsesPerRound)
        expect(round.horses.every((horse: Horse) => horse.name)).toBe(true)
      })
    })

    it('should generate unique horses for each round', async () => {
      const config = ConfigService.getConfig('default')

      wrapper = mount(HorseRacing, {
        props: {
          config,
          horses: mockHorses,
        },
      })

      await wrapper.find('[data-testid="generate-new-program-btn"]').trigger('click')
      await wrapper.vm.$nextTick()

      const raceSchedule = (wrapper.vm as any).raceSchedule
      expect(raceSchedule).toBeDefined()

      // Check that each round has the correct number of horses
      raceSchedule.forEach((round: Round) => {
        expect(round.horses.length).toBe(config.horsesPerRound)

        // Check that horses in each round are unique
        const horseNames = round.horses.map((horse: Horse) => horse.name)
        const uniqueNames = new Set(horseNames)
        expect(uniqueNames.size).toBe(horseNames.length)
      })
    })
  })

  describe('Programmes correctly displayed', () => {
    it('should display program correctly after generation', async () => {
      const config = ConfigService.getConfig('default')

      wrapper = mount(HorseRacing, {
        props: {
          config,
          horses: mockHorses,
        },
      })

      // Generate program
      await wrapper.find('[data-testid="generate-new-program-btn"]').trigger('click')
      await wrapper.vm.$nextTick()

      // Check that program section is visible
      const raceInfo = wrapper.find('[data-testid="race-info"]')
      expect(raceInfo.exists()).toBe(true)

      // Check that program horses are displayed
      const programHorses = wrapper.findAll('[data-testid="program-horse"]')
      expect(programHorses.length).toBe(config.roundsDistances.length * config.horsesPerRound)

      // Check that each program horse has position and name
      programHorses.forEach((horseElement) => {
        const position = horseElement.find('.col-pos')
        const name = horseElement.find('.col-name')

        expect(position.exists()).toBe(true)
        expect(name.exists()).toBe(true)
        expect(name.text()).toBeTruthy()
      })
    })

    it('should show correct number of rounds in program', async () => {
      const config = ConfigService.getConfig('default')

      wrapper = mount(HorseRacing, {
        props: {
          config,
          horses: mockHorses,
        },
      })

      await wrapper.find('[data-testid="generate-new-program-btn"]').trigger('click')
      await wrapper.vm.$nextTick()

      const raceSchedule = (wrapper.vm as any).raceSchedule
      expect(raceSchedule).toBeDefined()
      expect(raceSchedule.length).toBe(config.roundsDistances.length)

      // Each round should have the correct distance
      raceSchedule.forEach((round: Round, index: number) => {
        expect(round.distance).toBe(config.roundsDistances[index])
        expect(round.horses.length).toBe(config.horsesPerRound)
      })
    })
  })

  describe('Race starts and horses are finished in a right sequence', () => {
    it('should start race and finish horses in correct sequence', async () => {
      const config = ConfigService.getConfig('default')

      wrapper = mount(HorseRacing, {
        props: {
          config,
          horses: mockHorses,
        },
      })

      // Generate program first
      await wrapper.find('[data-testid="generate-new-program-btn"]').trigger('click')
      await wrapper.vm.$nextTick()

      // Start race
      const startBtn = wrapper.find('[data-testid="start-race-btn"]')
      expect(startBtn.exists()).toBe(true)

      await startBtn.trigger('click')

      // Verify race is running
      expect((wrapper.vm as any).running).toBe(true)

      // Simulate race progress by manually calling moveHorses
      const raceSchedule = (wrapper.vm as any).raceSchedule
      expect(raceSchedule).toBeDefined()
      const currentRound = raceSchedule[0]

      if (currentRound && currentRound.horses.length > 0) {
        // Move horses until they finish
        let allFinished = false
        let iterations = 0
        const maxIterations = 1000 // Prevent infinite loop

        while (!allFinished && iterations < maxIterations) {
          if ((wrapper.vm as any).moveHorses) {
            ;(wrapper.vm as any).moveHorses()
          }
          await wrapper.vm.$nextTick()

          allFinished = currentRound.horses.every((horse: Horse) => horse.finished)
          iterations++
        }

        // Verify all horses finished
        expect(allFinished).toBe(true)

        // Verify results are assigned
        expect(currentRound.results.length).toBe(currentRound.horses.length)

        // Verify horses have correct place assignments
        const finishedHorses = currentRound.horses.filter((horse: Horse) => horse.finished)
        expect(finishedHorses.length).toBe(currentRound.horses.length)

        // Check that places are assigned correctly (1, 2, 3, etc.)
        const places = finishedHorses
          .map((horse: Horse) => horse.place)
          .filter((place: number | null): place is number => place !== null)
        const sortedPlaces = [...places].sort((a, b) => a - b)
        expect(sortedPlaces).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].slice(0, places.length))
      }
    })

    it('should progress through multiple rounds in correct sequence', async () => {
      const config = ConfigService.getConfig('default')

      wrapper = mount(HorseRacing, {
        props: {
          config,
          horses: mockHorses,
        },
      })

      // Generate program
      await wrapper.find('[data-testid="generate-new-program-btn"]').trigger('click')
      await wrapper.vm.$nextTick()

      // Start race
      await wrapper.find('[data-testid="start-race-btn"]').trigger('click')

      const raceSchedule = (wrapper.vm as any).raceSchedule
      expect(raceSchedule).toBeDefined()
      const initialCurrentRound = (wrapper.vm as any).currentRound

      // Simulate completing first round
      if (raceSchedule[0]) {
        raceSchedule[0].horses.forEach((horse: Horse) => {
          horse.finished = true
          horse.place = raceSchedule[0].horses.indexOf(horse) + 1
        })
        raceSchedule[0].results = raceSchedule[0].horses.map((horse: Horse) => horse.name)

        // Trigger round completion
        if ((wrapper.vm as any).moveHorses) {
          ;(wrapper.vm as any).moveHorses()
        }
        await wrapper.vm.$nextTick()

        // Check that we moved to next round
        expect((wrapper.vm as any).currentRound).toBe(initialCurrentRound + 1)
      }
    })

    it('should assign correct finishing positions based on horse positions', async () => {
      const config = ConfigService.getConfig('default')

      wrapper = mount(HorseRacing, {
        props: {
          config,
          horses: mockHorses,
        },
      })

      await wrapper.find('[data-testid="generate-new-program-btn"]').trigger('click')
      await wrapper.vm.$nextTick()

      const raceSchedule = (wrapper.vm as any).raceSchedule
      expect(raceSchedule).toBeDefined()
      const currentRound = raceSchedule[0]

      if (currentRound && currentRound.horses.length > 0) {
        // Manually set horse positions to test finishing order
        currentRound.horses[0].position = 100 // First place
        currentRound.horses[1].position = 90 // Second place
        currentRound.horses[2].position = 80 // Third place

        // Mark horses as finished
        currentRound.horses.forEach((horse: Horse) => {
          horse.finished = true
        })

        // Assign places
        const horsesWithPlaces = HorseService.assignPlaces([...currentRound.horses])
        currentRound.results = horsesWithPlaces.map((horse: Horse) => horse.name)

        // Verify finishing order
        expect(horsesWithPlaces[0]?.place).toBe(1)
        expect(horsesWithPlaces[1]?.place).toBe(2)
        expect(horsesWithPlaces[2]?.place).toBe(3)

        // Verify results array matches finishing order
        expect(currentRound.results[0]).toBe(horsesWithPlaces[0]?.name)
        expect(currentRound.results[1]).toBe(horsesWithPlaces[1]?.name)
        expect(currentRound.results[2]).toBe(horsesWithPlaces[2]?.name)
      }
    })
  })
})

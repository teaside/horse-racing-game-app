import type { Horse } from '@/types'
import { HorseService } from '@/services/horseService'
import type { GameConfig } from '@/config/gameConfigs'
import { ConfigService } from '@/services/configService'

const state = () => ({
  horses: HorseService.generateHorses(ConfigService.getConfig('default')) as Horse[], // generate default horses
})

const mutations = {
  SET_HORSES(state: { horses: Horse[] }, horses: Horse[]) {
    state.horses = horses
  },
  RESET_HORSES(state: { horses: Horse[] }) {
    state.horses = state.horses.map((horse) => ({
      ...horse,
      position: 0,
      finished: false,
      place: null,
    }))
  },
}

const actions = {
  generateHorses(
    { commit }: { commit: (mutation: string, payload: Horse[]) => void },
    config: GameConfig,
  ) {
    const horses = HorseService.generateHorses(config)
    commit('SET_HORSES', horses)
  },
  resetHorsesForRace({ commit }: { commit: (mutation: string) => void }) {
    commit('RESET_HORSES')
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}

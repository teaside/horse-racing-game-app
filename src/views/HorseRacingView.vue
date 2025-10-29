<template>
  <div>
    <HorseRacing :config="config" :horses="horses" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import HorseRacing from '@/components/HorseRacing.vue'
import { ConfigService, type ConfigType } from '@/services/configService'
import type { GameConfig } from '@/config/gameConfigs'

defineOptions({
  name: 'HorseRacingView',
})

// Props for configuration setup (can be extended in the future)
interface Props {
  configType?: ConfigType
  customConfig?: Partial<GameConfig>
}

const props = withDefaults(defineProps<Props>(), {
  configType: 'default',
})

const store = useStore()

const horses = computed(() => store.state.game.horses)

// Get configuration
const config = computed(() =>
  props.customConfig
    ? ConfigService.createCustomConfig(props.customConfig)
    : ConfigService.getConfig(props.configType),
)
</script>

<style scoped></style>

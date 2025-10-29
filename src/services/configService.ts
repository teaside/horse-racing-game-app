import {
  defaultConfig,
  quickRaceConfig,
  championshipConfig,
  sprintConfig,
  extremeConfig,
  type GameConfig,
} from '@/config/gameConfigs'

export type ConfigType = 'default' | 'quick' | 'championship' | 'sprint' | 'extreme'

export class ConfigService {
  private static configs = {
    default: defaultConfig,
    quick: quickRaceConfig,
    championship: championshipConfig,
    sprint: sprintConfig,
    extreme: extremeConfig,
  }

  /**
   * Get configuration by type
   */
  static getConfig(type: ConfigType = 'default'): GameConfig {
    return this.configs[type]
  }

  /**
   * Get all available configurations
   */
  static getAllConfigs(): Record<ConfigType, GameConfig> {
    return this.configs
  }

  /**
   * Get list of available configuration types
   */
  static getAvailableTypes(): ConfigType[] {
    return Object.keys(this.configs) as ConfigType[]
  }

  /**
   * Create custom configuration
   */
  static createCustomConfig(config: Partial<GameConfig>): GameConfig {
    return {
      ...defaultConfig,
      ...config,
    }
  }
}

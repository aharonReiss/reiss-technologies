import * as migration_20261107_173540_baseline from './20261107_173540_baseline';
import * as migration_20261107_174235_client_onboarding from './20261107_174235_client_onboarding';
import * as migration_20261107_181811_client_credentials from './20261107_181811_client_credentials';
import * as migration_20261117_063740_short_links from './20261117_063740_short_links';
import * as migration_20261213_191757_localization from './20261213_191757_localization';

export const migrations = [
  {
    up: migration_20261107_173540_baseline.up,
    down: migration_20261107_173540_baseline.down,
    name: '20261107_173540_baseline',
  },
  {
    up: migration_20261107_174235_client_onboarding.up,
    down: migration_20261107_174235_client_onboarding.down,
    name: '20261107_174235_client_onboarding',
  },
  {
    up: migration_20261107_181811_client_credentials.up,
    down: migration_20261107_181811_client_credentials.down,
    name: '20261107_181811_client_credentials',
  },
  {
    up: migration_20261117_063740_short_links.up,
    down: migration_20261117_063740_short_links.down,
    name: '20261117_063740_short_links',
  },
  {
    up: migration_20261213_191757_localization.up,
    down: migration_20261213_191757_localization.down,
    name: '20261213_191757_localization'
  },
];

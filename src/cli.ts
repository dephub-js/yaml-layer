#!/usr/bin/env node
import { useCli } from '@dephub/layer';

import { yamlBuilderConfig } from '#/utils/config.ts';

await useCli({
  defaultConfigPath: 'yaml-layer.config.ts',
  description: __PKG_DESCRIPTION__,
  ...yamlBuilderConfig,
});

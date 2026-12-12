import { type DefineConfig, useConfig } from '@dephub/layer';

import type { YamlEntry } from './types.ts';

/**
 * `defineConfig` helper pre-bound to {@link YamlEntry} as the parser type.
 *
 * Use it to author `yaml-layer.config.ts` with full type inference.
 *
 * @example
 * ```ts
 * // yaml-layer.config.ts
 * import { defineConfig } from '@dephub/yaml-layer';
 *
 * export default defineConfig({
 *   contentDir: './content/services',
 *   outDir: './dist/services',
 * });
 * ```
 */
export const defineConfig: DefineConfig<YamlEntry> = useConfig();

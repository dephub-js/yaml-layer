import type { BuilderConfig } from '@dephub/layer';

import { writeLayerEntry } from '@dephub/layer-entry';
import readFile from '@dephub/read';
import { slug } from '@dephub/slug';
import path from 'node:path';

import type { YamlEntry } from '#/core/types.ts';

import { parseYaml } from '#/utils/parse.ts';

export const yamlBuilderConfig: BuilderConfig<YamlEntry> = {
  name: __PKG_NAME__.split('/')[1],
  outExtension: '.json',
  parser: parseYaml,
  pattern: '**/*.+(yaml|yml)',
  resolver: async ({ data, entry }) => {
    const _slug = slug(path.parse(entry).name);
    const _raw = await readFile(entry);

    return { ...data, _filePath: entry, _raw, _slug };
  },
  tasks: [writeLayerEntry],
  version: __PKG_VERSION__,
};

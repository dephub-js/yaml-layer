import { type LayerConfig } from '@dephub/layer';

/**
 * Parsed YAML document enriched with file and slug metadata.
 */
export interface YamlEntry {
  /** Additional parsed YAML fields keyed by property name. */
  [x: string]: unknown;
  /** Path to the source YAML file. */
  _filePath: string;
  /** Raw YAML string content read from disk. */
  _raw: string;
  /** URL-safe slug derived from the file path. */
  _slug: string;
}

/**
 * Layer configuration specialized for YAML parsing (`TParser = YamlEntry`).
 *
 * @template TSchemas - Schema definitions indexed by content group.
 */
export type YamlLayerConfig<
  TSchemas extends Record<string, any> = Record<never, any>,
> = LayerConfig<TSchemas, YamlEntry>; // or YamlConfig?

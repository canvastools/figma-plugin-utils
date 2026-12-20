import type { TVersionedData } from './storageTypes'

/**
 * A copy of the defaults of a store with the current version of the plugin.
 *
 * The package does not export it: the stores and `initStorageAsync` share it.
 */
const createVersionedDefaults = <T extends TVersionedData>(defaults: T, version: number): T => ({
  ...defaults,
  lastUsedVersion: version,
})

export { createVersionedDefaults }

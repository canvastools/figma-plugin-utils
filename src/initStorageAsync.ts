import type { TInitStorageOptions, TVersionedData } from './storageTypes'

import { createVersionedDefaults } from './createVersionedDefaults'
import { reportStorageError } from './reportStorageError'

/**
 * Reads a versioned value from a storage and brings it to the current shape.
 *
 * It works with each backend: pass the `read` and `write` pair of `clientStorageAdapter`, of `pluginDataAdapter` or your own.
 *
 * - Nothing stored: it writes the defaults and returns them.
 * - The same version: it returns the value with the keys that `defaults` added after the write.
 *   So a new key needs no new version.
 * - Another version: it adds the absent keys, keeps the stored values and writes the current version.
 * - A value that is not an object with `lastUsedVersion`: it reports `corrupt` and starts again from the defaults.
 *   A store that refuses such a value at each launch gives the user a plugin that does not open.
 *
 * A stored value always wins over a default.
 *
 * Nothing throws. When `read` throws, the result is the defaults, and the helper writes nothing: the stored data stays.
 * When `write` throws, the result is the data that the helper did not store.
 *
 * @example
 * const data = await initStorageAsync({
 *   version: config.version,
 *   defaults: { lastUsedVersion: config.version, theme: 'light' },
 *   ...pluginDataAdapter<TDocumentData>(figma.root, 'my-plugin'),
 * })
 */
const initStorageAsync = async <T extends TVersionedData>(options: TInitStorageOptions<T>): Promise<T> => {
  const { version, defaults, read, write, onError } = options

  const writeSafelyAsync = async (data: T): Promise<void> => {
    try {
      await write(data)
    } catch (error) {
      reportStorageError({ source: 'initStorageAsync()', kind: 'write', error, onError })
    }
  }

  let existing: T | null

  try {
    existing = await read()
  } catch (error) {
    reportStorageError({ source: 'initStorageAsync()', kind: 'unavailable', error, onError })

    return createVersionedDefaults(defaults, version)
  }

  if (existing == null) {
    const data = createVersionedDefaults(defaults, version)

    await writeSafelyAsync(data)

    return data
  }

  if (typeof existing !== 'object' || typeof (existing as Partial<TVersionedData>).lastUsedVersion !== 'number') {
    reportStorageError({ source: 'initStorageAsync()', kind: 'corrupt', error: existing, onError })

    const data = createVersionedDefaults(defaults, version)

    await writeSafelyAsync(data)

    return data
  }

  if (existing.lastUsedVersion === version) {
    const stored = existing
    const hasEveryKey = Object.keys(defaults).every((key) => key in stored)

    if (hasEveryKey) {
      return stored
    }

    const backfilled = { ...defaults, ...stored }

    await writeSafelyAsync(backfilled)

    return backfilled
  }

  const migrated = { ...defaults, ...existing, lastUsedVersion: version }

  await writeSafelyAsync(migrated)

  return migrated
}

export { initStorageAsync }

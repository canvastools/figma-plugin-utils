import type { TStorageAdapter, TStorageErrorHandler, TStoreOptions, TVersionedData } from './storageTypes'

import { clientStorageAdapter } from './clientStorageAdapter'
import { createVersionedDefaults } from './createVersionedDefaults'
import { initStorageAsync } from './initStorageAsync'
import { reportStorageError } from './reportStorageError'

/**
 * A `figma.clientStorage` store: for each user, the same in each file.
 *
 * The store owns the persistence and the versions. The project owns the shape of the data and its use.
 * The store keeps `data` while its caller keeps the store.
 *
 * `data` holds the defaults from the construction until `initAsync` replaces them with the stored data.
 * It is never `undefined`: the plugin answers its UI when the file runs, and the first `initAsync` takes two round trips to
 * Figma.
 * `data` is a copy, so a change before the load does not change the defaults of the merge.
 *
 * Nothing throws. A failed write gives `false`, a log line and a call of `onError`.
 *
 * After a failed read, `data` holds the defaults, and the store does not write: a write puts the defaults over the stored data.
 * `writeAsync` then gives `false` and reports `unavailable`, until an `initAsync` reads the storage.
 *
 * @example
 * const clientStorage = await new ClientStorage<TClientData>({
 *   key: 'my-plugin',
 *   version: config.version,
 *   defaults: { lastUsedVersion: config.version, templates: [] },
 *   onError: (kind) => figma.notify(kind === 'quota' ? 'The storage is full' : 'Changes were not saved', { error: true }),
 * }).initAsync()
 *
 * clientStorage.data.templates.push(template)
 * await clientStorage.writeAsync()
 */
class ClientStorage<T extends TVersionedData> {
  data: T

  private adapter: TStorageAdapter<T>
  private key: string
  private version: number
  private defaults: T
  private onError: TStorageErrorHandler | undefined
  /** Whether the read of the last `initAsync` failed. The stored data is then not known. */
  private hasFailedRead = false

  constructor({ key, version, defaults, onError }: TStoreOptions<T>) {
    this.adapter = clientStorageAdapter<T>(key, onError)
    this.key = key
    this.version = version
    this.defaults = defaults
    this.onError = onError
    this.data = createVersionedDefaults(defaults, version)
  }

  /** Loads the stored value into `data`, with the migration of `initStorageAsync`. */
  async initAsync(): Promise<ClientStorage<T>> {
    let hasFailedRead = false

    /* The `read` of the adapter gives `null` for a failed read, and `initStorageAsync` takes `null` as a first run */
    const readOrThrowAsync = async (): Promise<T | null> => {
      try {
        return ((await figma.clientStorage.getAsync(this.key)) as T) ?? null
      } catch (error) {
        hasFailedRead = true
        throw error
      }
    }

    this.data = await initStorageAsync<T>({
      version: this.version,
      defaults: this.defaults,
      onError: this.onError,
      read: readOrThrowAsync,
      write: this.adapter.write,
    })
    this.hasFailedRead = hasFailedRead

    return this
  }

  /** Stores `data`. `false` when Figma refused the write or the read of the last `initAsync` failed. */
  async writeAsync(): Promise<boolean> {
    if (this.hasFailedRead) {
      reportStorageError({
        source: 'ClientStorage.writeAsync()',
        kind: 'unavailable',
        error: new Error('The last initAsync() could not read the storage'),
        onError: this.onError,
      })

      return false
    }

    return this.adapter.write(this.data)
  }

  /**
   * Removes the key from `figma.clientStorage`, so the next `initAsync` is a first run.
   *
   * `data` also goes back to the defaults. The store stays alive after the call, and a later `writeAsync` otherwise puts the
   * removed value back.
   */
  async deleteAsync(): Promise<boolean> {
    try {
      await figma.clientStorage.deleteAsync(this.key)
    } catch (error) {
      reportStorageError({ source: 'ClientStorage.deleteAsync()', kind: 'write', error, onError: this.onError })

      return false
    }

    this.data = createVersionedDefaults(this.defaults, this.version)
    this.hasFailedRead = false

    return true
  }
}

export { ClientStorage }

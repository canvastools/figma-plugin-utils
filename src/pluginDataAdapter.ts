import type { TStorageErrorHandler, TSyncStorageAdapter } from './storageTypes'

import { isQuotaError } from './isQuotaError'
import { reportStorageError } from './reportStorageError'

/**
 * The plugin data of one node as a storage adapter: a JSON string under one key.
 *
 * It works for each node: the document root for the data of the file, a scene node for the data of a layer.
 *
 * `read` gives `null` for no data, for text that is not JSON and for a deleted node.
 * For text that is not JSON, `onError` gets `corrupt`.
 * `write` gives `false` when the node is deleted or Figma refused the value. `onError` then gets `quota` or `write`.
 *
 * @example
 * const { read, write } = pluginDataAdapter<TNodeData>(node, 'my-plugin')
 */
const pluginDataAdapter = <T>(node: BaseNode, key: string, onError?: TStorageErrorHandler): TSyncStorageAdapter<T> => ({
  read: () => {
    let raw: string

    try {
      raw = node.getPluginData(key)
    } catch {
      /* A deleted node has nothing to read */
      return null
    }

    if (!raw) {
      return null
    }

    try {
      return JSON.parse(raw) as T
    } catch (error) {
      reportStorageError({ source: 'pluginDataAdapter().read', kind: 'corrupt', error, onError })

      return null
    }
  },
  write: (data) => {
    try {
      node.setPluginData(key, JSON.stringify(data))

      return true
    } catch (error) {
      reportStorageError({ source: 'pluginDataAdapter().write', kind: isQuotaError(error) ? 'quota' : 'write', error, onError })

      return false
    }
  },
})

export { pluginDataAdapter }

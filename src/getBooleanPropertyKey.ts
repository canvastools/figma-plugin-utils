import { isNodeAlive } from './isNodeAlive'

/**
 * The key of the BOOLEAN property that controls the visibility of a layer, or `null`.
 *
 * A layer can bind a component property in three places, and Figma keeps three references.
 * Only `visible` can hold a BOOLEAN property: the other two bind text and instance swaps.
 * So one key read gives the full answer, and it is faster than a scan of each reference.
 *
 * This is the layer half of `hasBooleanProperties`. That helper says if the component declares booleans.
 * This helper says which boolean controls this layer.
 * A state enumerator needs both to tell an independent switch from a nested switch.
 *
 * The key is as Figma stores it, with its suffix (`Show icon#12:3`). The definitions use the same key.
 *
 * The helper gives `null` for a layer with no binding, for a node type with no references and for a node that it cannot read.
 * All three mean the same for a caller: this layer has no boolean.
 *
 * - Pass the key through `getPropertyName` before a user sees it.
 *
 * @example
 * // Whether one of the booleans of the component controls the layer
 * const key = getBooleanPropertyKey(layer)
 *
 * if (key && booleanKeys.includes(key)) { ... }
 *
 * @example
 * // The name of the boolean for the user
 * const key = getBooleanPropertyKey(layer)
 * const label = key ? getPropertyName(key) : null
 */
const getBooleanPropertyKey = (node: SceneNode): string | null => {
  if (!isNodeAlive(node)) {
    return null
  }

  try {
    if (!('componentPropertyReferences' in node)) {
      return null
    }

    const references = node.componentPropertyReferences

    return references?.visible ?? null
  } catch (error) {
    console.log('Error in getBooleanPropertyKey() :', error)

    return null
  }
}

export { getBooleanPropertyKey }

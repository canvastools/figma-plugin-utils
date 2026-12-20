import { isNodeAlive } from './isNodeAlive'

/**
 * The type of a node, or `null` for a deleted node.
 *
 * A deleted node is a usual member of a list that a plugin holds across an `await`, so it gets no log.
 *
 * The package does not export it: the type guards share it.
 */
const readNodeType = (node: BaseNode): NodeType | null => (isNodeAlive(node) ? node.type : null)

export { readNodeType }

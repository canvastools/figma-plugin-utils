/**
 * The type of a node, or `null` for a deleted node.
 *
 * A deleted node throws on the read. It is a usual member of a list that a plugin holds across an `await`, so it gets no log.
 *
 * The package does not export it: the type guards share it.
 */
const readNodeType = (node: BaseNode): NodeType | null => {
  try {
    return node.type
  } catch {
    return null
  }
}

export { readNodeType }

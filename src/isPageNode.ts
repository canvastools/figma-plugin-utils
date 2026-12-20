import { readNodeType } from './readNodeType'

/**
 * Narrows a node to a `PageNode`.
 *
 * It is a type predicate, not a plain comparison. After the check, TypeScript knows `selection`, `loadAsync` and the plugin
 * data of the page.
 * So the branch needs no cast.
 *
 * It gives `false` for a deleted node.
 *
 * - Use `getPageOfNode` to end a walk of the ancestors. Do not walk `parent` by hand.
 */
const isPageNode = (node: BaseNode): node is PageNode => {
  return readNodeType(node) === 'PAGE'
}

export { isPageNode }

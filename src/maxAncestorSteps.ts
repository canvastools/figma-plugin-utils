/**
 * The maximum number of ancestors that a walk up the tree reads: the last guard against a broken chain.
 *
 * The package does not export it: the walks up the tree share it.
 */
const MAX_ANCESTOR_STEPS = 1000

export { MAX_ANCESTOR_STEPS }

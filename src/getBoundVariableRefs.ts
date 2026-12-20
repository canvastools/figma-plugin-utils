import { isNodeAlive } from './isNodeAlive'
import { isVariableAlias } from './isVariableAlias'

/** Where the helper found a binding. The place also gives the meaning of the binding. */
export type TBoundVariableSource =
  /** A field of the node: `fills`, `width`, `visible`, `characters`. */
  | 'field'
  /** A component property of this instance, bound to a variable and not to a value. */
  | 'componentProperty'
  /** The default value of a property that this component declares. */
  | 'componentPropertyDefinition'

export type TBoundVariableRef = {
  /** The field or the property key, as Figma stores it: `fills`, `fontSize`, `Show icon#12:3`. */
  field: string
  /** The position in an array field, for example `1` for `fills[1]`. `null` for the other fields. */
  index: number | null
  variableId: string
  source: TBoundVariableSource
}

/**
 * Each variable that a node binds, from the three places where Figma keeps them.
 *
 * The question is one: "what does this layer depend on". The API keeps the answer in three places, and a caller does not need
 * to know them:
 *
 * - `boundVariables`. A value is one alias (`width`, `visible`), a list of aliases (`fills`, `effects`, the text fields) or a
 *   nested object by property name (`componentProperties`).
 * - `componentProperties`, where an instance records a property that a variable controls.
 *   It is the same binding as the nested object above, and the result has it once.
 * - `componentPropertyDefinitions`, where a component declares a default value that is a variable.
 *
 * The helper reads the shape, not a list of fields. Figma adds new fields that can bind.
 * A list of known keys gives "nothing here" for each new field, and nobody sees the missed binding.
 * An unexpected binding costs only a lookup with no result.
 *
 * It does not throw. A node that it cannot read and a type with no bindings give an empty list.
 * Both mean the same for a caller.
 *
 * @example
 * const refs = getBoundVariableRefs(layer)
 *
 * // → [{ field: 'fills', index: 0, variableId: 'VariableID:88:973', source: 'field' }]
 */
const getBoundVariableRefs = (node: SceneNode): TBoundVariableRef[] => {
  if (!isNodeAlive(node)) {
    return []
  }

  const refs: TBoundVariableRef[] = []

  /* The nested object and the instance properties describe the same binding twice */
  const seen = new Set<string>()

  const add = (field: string, index: number | null, variableId: string, source: TBoundVariableSource): void => {
    const key = `${source}\0${field}\0${index ?? ''}\0${variableId}`

    if (seen.has(key)) {
      return
    }

    seen.add(key)
    refs.push({ field, index, variableId, source })
  }

  try {
    const boundVariables = 'boundVariables' in node ? node.boundVariables : null

    if (boundVariables) {
      Object.entries(boundVariables).forEach(([field, value]) => {
        if (isVariableAlias(value)) {
          add(field, null, value.id, 'field')

          return
        }

        if (Array.isArray(value)) {
          value.forEach((item, index) => {
            if (isVariableAlias(item)) {
              add(field, index, item.id, 'field')
            }
          })

          return
        }

        /* `componentProperties`, keyed by property name rather than by field */
        if (typeof value === 'object' && value !== null) {
          Object.entries(value as Record<string, unknown>).forEach(([propertyKey, alias]) => {
            if (isVariableAlias(alias)) {
              add(propertyKey, null, alias.id, 'componentProperty')
            }
          })
        }
      })
    }
  } catch (error) {
    console.log('Error in getBoundVariableRefs() :', error)
  }

  try {
    if ('componentProperties' in node && node.componentProperties) {
      Object.entries(node.componentProperties).forEach(([propertyKey, property]) => {
        Object.values(property.boundVariables ?? {}).forEach((alias) => {
          if (isVariableAlias(alias)) {
            add(propertyKey, null, alias.id, 'componentProperty')
          }
        })
      })
    }
  } catch (error) {
    console.log('Error in getBoundVariableRefs() :', error)
  }

  try {
    /* Throws on a variant — the definitions belong to the set, and the set is walked too */
    if ('componentPropertyDefinitions' in node && node.componentPropertyDefinitions) {
      Object.entries(node.componentPropertyDefinitions).forEach(([propertyKey, definition]) => {
        Object.values(definition.boundVariables ?? {}).forEach((alias) => {
          if (isVariableAlias(alias)) {
            add(propertyKey, null, alias.id, 'componentPropertyDefinition')
          }
        })
      })
    }
  } catch {
    /* A variant answers this with a throw. Not an error, and nothing is lost */
  }

  return refs
}

export { getBoundVariableRefs }

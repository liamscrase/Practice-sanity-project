import blockContent from './objects/blockContent'
import post from './documents/post'
import recipe from './documents/recipe'
import category from './documents/category'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types

export const schemaTypes = [blockContent, category, post, recipe]


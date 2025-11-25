import { parse } from 'postcss'
import { createInput } from './input'
import { validateOptions } from './options'
import { createOutput } from './output'

const input = createInput()

export default (options = {}) => {
    options = validateOptions(options)

    return {
        postcssPlugin: 'postcss-tailwind-deduplicate',
        Once(root) {
            const identifiers = input.get(options)
            const output = createOutput(root).get(identifiers)

            root.removeAll()
            root.append(parse(output))
        },
    }
}

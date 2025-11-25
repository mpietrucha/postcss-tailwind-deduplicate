import { existsSync } from 'fs'
import { isString } from 'lodash-es'

export const validateInput = input => {
    if (isString(input) && existsSync(input)) {
        return
    }

    throw new Error(
        'postcss-tailwind-deduplicate: Invalid or missing input file.',
    )
}

export const validateOptions = options => {
    validateInput(options.input)

    return options
}

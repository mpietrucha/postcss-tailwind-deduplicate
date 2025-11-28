import { existsSync } from 'fs'

export const validateInput = input => {
    if (typeof input === 'string' && existsSync(input)) {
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

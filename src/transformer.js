import { parse, stringify } from '@adobe/css-tools'
import { readFileSync } from 'fs'
import { createNormalizer } from './normalizer'

export class Transformer {
    constructor(input) {
        this.input = parse(createNormalizer(input).normalize())
    }

    rules() {
        return this.input.stylesheet.rules
    }

    walk(enter) {
        const traverse = rule => {
            enter(rule)

            rule.rules && rule.rules.forEach(traverse)
        }

        this.rules().forEach(traverse)
    }

    filter(predicate) {
        const filter = rule => {
            if (!predicate(rule)) {
                return false
            }

            if (rule.rules === undefined) {
                return true
            }

            if (rule.rules.length === 0) {
                return false
            }

            return (rule.rules = rule.rules.filter(filter))
        }

        this.input.stylesheet.rules = this.rules().filter(filter)
    }

    transform() {
        return stringify(this.input)
    }
}

export const createTransformer = input => {
    return new Transformer(input)
}

export const createFileTransformer = options => {
    const { input } = options

    return createTransformer(readFileSync(input))
}

export const createIdentifiers = rule => {
    return [rule.selectors, rule.name].flat().filter(Boolean)
}

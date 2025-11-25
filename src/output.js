import { createIdentifiers, createTransformer } from './transformer'

export class Output {
    constructor(root) {
        this.transformer = createTransformer(root.toString())
    }

    get(identifiers) {
        this.transformer.filter(rule => this.filter(rule, identifiers))

        return this.transformer.transform()
    }

    filter(rule, identifiers) {
        return !this.reject(rule, identifiers)
    }

    reject(rule, identifiers) {
        return createIdentifiers(rule).find(id => identifiers.has(id))
    }
}

export const createOutput = root => {
    return new Output(root)
}

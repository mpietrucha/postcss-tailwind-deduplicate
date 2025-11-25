import { createFileTransformer, createIdentifiers } from './transformer'

export class Input {
    get(options) {
        return this.identifiers || this.build(options)
    }

    build(options) {
        this.identifiers = new Set()

        createFileTransformer(options.input).walk(rule => this.handle(rule))

        return this.get()
    }

    handle(rule) {
        createIdentifiers(rule).forEach(id => this.identifiers.add(id))
    }
}

export const createInput = () => {
    return new Input()
}

import { transform } from 'lightningcss'

export class Normalizer {
    constructor(input) {
        this.input = input
    }

    buffer() {
        const { input } = this

        return Buffer.isBuffer(input) ? input : Buffer.from(input)
    }

    normalize() {
        const code = this.buffer()

        return transform({ code }).code.toString('utf8')
    }
}

export const createNormalizer = input => {
    return new Normalizer(input)
}

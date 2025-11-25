import { defineBuildConfig } from 'unbuild'

const rollup = {
    inlineDependencies: true,
    output: { exports: 'default' },
}

export default defineBuildConfig({ rollup })

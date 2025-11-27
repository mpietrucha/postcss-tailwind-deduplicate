# PostCSS Tailwind Deduplicate

[![Latest Version on NPM](https://img.shields.io/npm/v/@mpietrucha/postcss-tailwind-deduplicate.svg?style=flat-square)](https://npmjs.com/package/@mpietrucha/postcss-tailwind-deduplicate)
[![npm downloads](https://img.shields.io/npm/dt/@mpietrucha/postcss-tailwind-deduplicate.svg?style=flat-square)](https://npmjs.com/package/@mpietrucha/postcss-tailwind-deduplicate)
[![MIT Licensed](https://img.shields.io/badge/license-MIT-brightgreen.svg?style=flat-square)](LICENSE)

A PostCSS plugin that removes duplicate Tailwind CSS class definitions from your compiled CSS, resulting in smaller and cleaner output files.

## Installation

You can install the package via npm:

```bash
npm install --save-dev @mpietrucha/postcss-tailwind-deduplicate
```

## Usage

Add the plugin to your PostCSS configuration:

```javascript
module.exports = {
  plugins: [
    require('@mpietrucha/postcss-tailwind-deduplicate')({
      input: './path/to/your/tailwind-output.css'
    })
  ]
}
```

## Configuration

### `input`

**Type:** `string` (required)

Path to your Tailwind CSS file. The plugin will extract all class definitions from this file and remove any matching definitions from the processed CSS.

## License

The MIT License (MIT). Please see [License File](LICENSE) for more information.

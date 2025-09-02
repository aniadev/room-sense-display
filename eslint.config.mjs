// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import prettier from 'eslint-config-prettier'

export default withNuxt(
	// Your custom configs here
	{
		...prettier,
		rules: {
			'vue/html-self-closing': [
				'error',
				{
					html: {
						void: 'always',
						normal: 'always', // ép <div /> <span /> ...
						component: 'always'
					},
					svg: 'always',
					math: 'always'
				}
			],
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-unused-vars': 'warn'
		}
	}
)

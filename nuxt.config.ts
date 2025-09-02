// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },

	modules: [
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxt/icon',
		'@nuxt/image',
		'@nuxtjs/color-mode',
		'@pinia/nuxt',
		'@vueuse/nuxt',
		'shadcn-nuxt',
		'nuxt-echarts',
		'@nuxtjs/tailwindcss'
	],

	shadcn: {
		/**
		 * Prefix for all the imported component
		 */
		prefix: '',
		/**
		 * Directory that the component lives in.
		 * @default "./components/ui"
		 */
		componentDir: '@/components/ui'
	},

	// CSS configuration
	postcss: {
		plugins: {
			tailwindcss: {},
			autoprefixer: {}
		}
	},
	css: ['~/assets/scss/main.scss'],
	tailwindcss: {
		cssPath: '~/assets/css/tailwind.css'
	},

	vite: {
		plugins: []
	},

	// TypeScript configuration
	typescript: {
		typeCheck: true
	}
})

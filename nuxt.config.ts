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
		'@nuxtjs/tailwindcss',
		'@vite-pwa/nuxt'
	],

	app: {
		head: {
			link: [
				{ rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
				{ rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
				{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
			],
			meta: [{ name: 'apple-mobile-web-app-title', content: 'Room Sense' }]
		}
	},

	// Installable on a phone or wall tablet. Readings are never cached: offline must not look current.
	pwa: {
		registerType: 'autoUpdate',
		manifest: {
			id: '/',
			name: 'Room Sense Display',
			short_name: 'Room Sense',
			description: 'Temperature and humidity of one room.',
			display: 'standalone',
			theme_color: '#bfe3ee',
			background_color: '#bfe3ee',
			icons: [
				{ src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
				{ src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
				{ src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
			]
		},
		generateSW: {
			// Pages are rendered by the server, so there is no cached page to fall back to.
			navigateFallback: undefined,
			globPatterns: ['**/*.{js,css,woff2}', 'favicon.ico', 'icon.svg']
		},
		// A wall display is never reloaded by hand, so it looks for a new build every hour.
		client: { periodicSyncForUpdates: 3600 }
	},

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

	// Used by "pnpm build:cf"; "pnpm build" keeps the plain Node server.
	nitro: {
		cloudflare: {
			deployConfig: true,
			nodeCompat: true,
			wrangler: { name: 'room-sense-display' }
		}
	},

	// Set through NUXT_THINGSPEAK_* variables, see .env.example. Server only.
	runtimeConfig: {
		thingspeak: {
			baseUrl: 'https://api.thingspeak.com',
			channelId: '',
			readApiKey: '',
			temperatureField: '',
			humidityField: ''
		}
	},

	// Emits "dark" on <html>, the class Tailwind's darkMode setting expects.
	colorMode: {
		preference: 'system',
		fallback: 'light',
		classSuffix: ''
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

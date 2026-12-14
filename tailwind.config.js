/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: {
		files: [
			// all directories and extensions will correspond to your Nuxt config
			'srcDir/app/components/**/*.{vue,js,jsx,mjs,ts,tsx}',
			'srcDir/app/layouts/**/*.{vue,js,jsx,mjs,ts,tsx}',
			'srcDir/app/pages/**/*.{vue,js,jsx,mjs,ts,tsx}',
			'srcDir/app/plugins/**/*.{js,ts,mjs}',
			'srcDir/app/composables/**/*.{js,ts,mjs}',
			'srcDir/app/utils/**/*.{js,ts,mjs}',
			'srcDir/app/{A,a}pp.{vue,js,jsx,mjs,ts,tsx}',
			'srcDir/app/{E,e}rror.{vue,js,jsx,mjs,ts,tsx}',
			'srcDir/app/app.config.{js,ts,mjs}',
			'srcDir/app/app/spa-loading-template.html'
		]
	},

	theme: {
    	extend: {
    		fontFamily: {
    			sans: [
    				'"Bricolage Grotesque"',
    				'system-ui',
    				'sans-serif'
    			],
    			mono: [
    				'jetbrains',
    				'monospace'
    			],
    			tiemposFine: [
    				'TestTiemposFine',
    				'serif'
    			],
    			tiemposHeadline: [
    				'TestTiemposHeadline',
    				'serif'
    			],
    			tiemposText: [
    				'TestTiemposText',
    				'serif'
    			]
    		},
    		colors: {
    			primary: {
    				'50': '#EAFBF1',
    				'100': '#D4F7E3',
    				'200': '#A8EFC7',
    				'300': '#7CE7AB',
    				'400': '#50DF8F',
    				'500': '#16BD4F',
    				'600': '#139C42',
    				'700': '#0F7B34',
    				'800': '#0B5A26',
    				'900': '#073919',
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			secondary: {
    				'50': '#F2F5F8',
    				'100': '#E6E9ED',
    				'200': '#CDD2D7',
    				'300': '#B0B5BD',
    				'400': '#939AA3',
    				'500': '#292D32',
    				'600': '#5A616A',
    				'700': '#43484E',
    				'800': '#2C2E31',
    				'900': '#151618',
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			green: {
    				'25': '#F6FEF9',
    				'50': '#ECFDF3',
    				'100': '#D1FADF',
    				'200': '#A6F4C5',
    				'300': '#6CE9A6',
    				'400': '#32D583',
    				'500': '#12B76A',
    				'600': '#039855',
    				'700': '#027A48',
    				'800': '#05603A',
    				'900': '#054F31'
    			},
    			success: {
    				'25': '#F6FEF9',
    				'50': '#ECFDF3',
    				'100': '#D1FADF',
    				'200': '#A6F4C5',
    				'300': '#6CE9A6',
    				'400': '#32D583',
    				'500': '#12B76A',
    				'600': '#039855',
    				'700': '#027A48',
    				'800': '#05603A',
    				'900': '#054F31'
    			},
    			error: {
    				'25': '#FFFBFA',
    				'50': '#FEF3F2',
    				'100': '#FEE4E2',
    				'200': '#FECDCA',
    				'300': '#FDA29B',
    				'400': '#F97066',
    				'500': '#F04438',
    				'600': '#D92D20',
    				'700': '#B42318',
    				'800': '#912018',
    				'900': '#7A271A'
    			},
    			warning: {
    				'25': '#FFFCF5',
    				'50': '#FFFAEB',
    				'100': '#FEF0C7',
    				'200': '#FEDF89',
    				'300': '#FEC84B',
    				'400': '#FDB022',
    				'500': '#F79009',
    				'600': '#DC6803',
    				'700': '#B54708',
    				'800': '#93370D',
    				'900': '#7A2E0E'
    			},
    			gray: {
    				'25': '#FCFCFD',
    				'50': '#F9FAFB',
    				'100': '#F2F4F7',
    				'200': '#EAECF0',
    				'300': '#D0D5DD',
    				'400': '#98A2B3',
    				'500': '#667085',
    				'600': '#475467',
    				'700': '#344054',
    				'800': '#1D2939',
    				'900': '#1E2329'
    			},
    			sky: 'hsl(var(--sky))',
    			ridge: 'hsl(var(--ridge))',
    			foothill: 'hsl(var(--foothill))',
    			water: {
    				DEFAULT: 'hsl(var(--water))',
    				foreground: 'hsl(var(--on-water))',
    				muted: 'hsl(var(--on-water-muted))'
    			},
    			sun: 'hsl(var(--sun))',
    			marker: 'hsl(var(--marker))',
    			ink: 'hsl(var(--ink))',
    			background: 'hsl(var(--background))',
    			foreground: 'hsl(var(--foreground))',
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			accent: {
    				DEFAULT: 'hsl(var(--accent))',
    				foreground: 'hsl(var(--accent-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			chart: {
    				'1': 'hsl(var(--chart-1))',
    				'2': 'hsl(var(--chart-2))',
    				'3': 'hsl(var(--chart-3))',
    				'4': 'hsl(var(--chart-4))',
    				'5': 'hsl(var(--chart-5))'
    			}
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		}
    	}
    },
	plugins: [require("tailwindcss-animate")]
}

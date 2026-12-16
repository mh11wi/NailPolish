import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { imagetools } from 'vite-imagetools';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
	const env = loadEnv(mode, process.cwd(), ''); // Load all env variables regardless of VITE_ prefix
  
	return {
		base: "https://mh11wi.github.io/NailPolish/",
    build: {
      assetsInlineLimit: 0,
      rollupOptions: {
        input: {
          main: 'index.html',
          embed: 'embed.html'
        }
      }
    },
		plugins: [
      vue({
        template: {
          compilerOptions: {
            compatConfig: {
              MODE: 3
            }
          }
        }
      }),
      command === 'build' ? imagetools() : null,
    ],
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url)),
				vue: '@vue/compat'
			},
			extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
		},
		css: {
			preprocessorOptions: {
				scss: {
					silenceDeprecations: ['import'],
					quietDeps: true, // Suppress warnings from dependencies
					additionalData: `$primary-color: ${env.VITE_PRIMARY_COLOR};` // Pass as Sass variable
				}
			}
		}
	}
})
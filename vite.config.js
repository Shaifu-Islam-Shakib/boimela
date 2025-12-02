import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import terminal from 'vite-plugin-terminal';


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),

    terminal({ // Configures the plugin
      console: 'terminal', // Logs appear ONLY in terminal
      // or use 'console' to output to both terminal AND browser console
    })
  ],
});




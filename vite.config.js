import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.DEPLOY_TARGE === "github" ? "/ReactTodo/" : "/",
  plugins: [react(), tailwindcss()],
})

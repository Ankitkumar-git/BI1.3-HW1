import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// Requests starting with /books are forwarded to your backend, so CORS is not needed
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/books": process.env.API_URL || "http://localhost:3000",
        },
    },
})

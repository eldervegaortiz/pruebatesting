import {defineConfig} from 'vitest/config'

export default defineConfig({
    test: { 
        environment: 'node',
        include: ['**/*.test.js'],
        env: {
            NODE_ENV: 'test',
            JWT_SECRET: 'secreto para pruebas', // jwt secreto para pruebas, no se debe usar en producción, ya que el
            JWT_EXPIRES_IN: '1h'
        },
        setupFiles: ['./test/setup-db.js'],
        hookTimeout: 60_000,
        coverage: {
            provider: 'v8',
            reporter: ['text',  'html'],
            include: ["controllers/**", "helpers/**", "middleware/**"],
        },

    },
})
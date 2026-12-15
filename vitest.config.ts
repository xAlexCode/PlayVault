import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],   // kör bara enhets- och integrationstester i src
    exclude: ['tests/e2e/**', 'node_modules/**'],   // rör inte Playwright-testerna, för annars kan vitest försöka köra dem och krascha
  },
})
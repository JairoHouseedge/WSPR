import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

export default defineConfig({
  testDir: './tests/specs',

  /* Timeout por test */
  timeout: 100000,

  /* Configuración de expect */
  expect: {
    timeout: 10000
  },

  /* Ejecutar tests secuencialmente para ver mejor en UI */
  fullyParallel: true, // false para ver mejor

  /* Reintentar tests fallidos */
  retries: 0, // 0 en local para ver mejor

  /* Un solo worker para ejecución secuencial */
  workers: 1, // 1 worker

  /* Reporter */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list']
  ],

  /* Configuración compartida para todos los proyectos */
  use: {
    baseURL: process.env.BASE_URL || 'https://wspr-seeker-app-dev-lu4td.ondigitalocean.app/faqs',

    // TRUE para que NO se abra navegador externo
    headless: true, // CAMBIAR A TRUE

    // Slow motion para ver mejor en UI
    launchOptions: {
      slowMo: 500, // Reducir a 500ms es suficiente
    },

    // Capturar todo para el UI Mode
    trace: 'on',
    screenshot: 'on',
    video: 'on',

    /* Timeouts */
    navigationTimeout: 30000,
    actionTimeout: 15000,

    /* Viewport */
    viewport: { width: 1280, height: 720 },
  },

  /* Configurar proyectos para diferentes navegadores */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        headless: true, // TRUE para ver solo en UI Mode
      },
    },
  ],
});
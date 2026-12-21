import { chromium, defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  

  fullyParallel: true,
  workers:10,
 
  reporter: [['html', { open: 'never' }]],
  
  use: {
   
    trace: 'retain-on-failure',
    screenshot:"only-on-failure",      
    video:"on-first-retry",

    
    headless:false,
    actionTimeout:10000,
    navigationTimeout:20000,

  },

  
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome']
      },
    },

  ]
});

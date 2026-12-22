
import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    workers: 1,
    reporter: 'html',

    use: {
        browserName: 'chromium',
        channel: 'msedge',
        headless: false
    }
});
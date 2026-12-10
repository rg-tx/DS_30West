import { chromium, webkit } from 'playwright-core';
import { runHomepageChecks } from './homepage.browser.mjs';

await runHomepageChecks({ chromium, webkit });

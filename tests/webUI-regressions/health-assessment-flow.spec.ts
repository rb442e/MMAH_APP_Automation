// health-assessment-flow Test Implementation
// Authentication is handled automatically via storageState (see auth.setup.ts)

import { test, expect } from '@playwright/test';

test.describe('health-assessment-flow Test Implementation', () => {
  test('Complete health assessment retake flow', async ({ page }) => {

    // Navigate – session is already authenticated via storageState
    await page.goto('/wellbeing/', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('load');

    // Dismiss any onboarding modals that may still appear with storageState
    try {
      const skipBtn = page.getByTestId('skipnow');
      await skipBtn.waitFor({ state: 'visible', timeout: 5000 });
      await skipBtn.click();
    } catch { /* skip-now modal did not appear */ }

    try {
      const closePopover = page.getByRole('button', { name: 'Close popover' });
      await closePopover.waitFor({ state: 'visible', timeout: 5000 });
      await closePopover.click();
    } catch { /* popover did not appear */ }

    // Health assessment retake flow
    await page.getByTestId('profile-button').waitFor({ state: 'visible', timeout: 15000 });
    await page.getByTestId('profile-button').click();

    await page.getByRole('button', { name: 'View MH100 screen' }).waitFor({ state: 'visible', timeout: 15000 });
    await page.getByRole('button', { name: 'View MH100 screen' }).click();

    await page.getByRole('button', { name: 'Retake HRA' }).waitFor({ state: 'visible', timeout: 15000 });
    await page.getByRole('button', { name: 'Retake HRA' }).click();

    await page.getByText('About You').waitFor({ state: 'visible', timeout: 15000 });
    await page.getByText('About You').click();
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: 'Click here to edit Is English' }).waitFor({ state: 'visible', timeout: 15000 });
    await page.getByRole('button', { name: 'Click here to edit Is English' }).click();
    await page.locator('label').filter({ hasText: 'Yes' }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    await page.getByRole('button', { name: 'Click here to edit How well' }).click();
    await page.locator('label').filter({ hasText: 'Very well' }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    await page.getByTestId('hra-close-reviewid').click();
  });
});


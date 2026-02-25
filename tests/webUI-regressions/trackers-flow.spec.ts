// trackers-flow Test Implementation
// Authentication is handled automatically via storageState (see auth.setup.ts)

import { test, expect } from '@playwright/test';

test.describe('Trackers', () => {
  test('Add and edit trackers', async ({ page }) => {
    // Navigate – session is already authenticated via storageState
    await page.goto('/wellbeing/my-journey/', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('load');

    // Dismiss any onboarding modals that may still appear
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

    // Helper: open a tracker from the "My Day" panel, add a value, save, and close
    async function addTrackerValue(trackerLabel: string, addButtonName: string, value: string) {
      // Ensure the page is still on the right URL before each tracker operation
      if (!page.url().includes('/wellbeing/')) {
        await page.goto('/wellbeing/my-journey/', { waitUntil: 'domcontentloaded' });
        await page.waitForLoadState('load');
      }

      // 1. Open the Trackers "My Day" panel
      await page.getByTestId('connect-prompt-icon-button').waitFor({ state: 'visible', timeout: 15000 });
      await page.getByTestId('connect-prompt-icon-button').click();

      // 2. Click the tracker row (matches "Steps No data" or "Steps 0 steps today" etc.)
      const trackerBtn = page.getByRole('button', { name: new RegExp(`^${trackerLabel}`) });
      await trackerBtn.waitFor({ state: 'visible', timeout: 10000 });
      await trackerBtn.click();

      // 3. On the tracker detail view, click "Add steps" / "Add exercise minutes" etc.
      const addBtn = page.getByRole('button', { name: addButtonName });
      await addBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addBtn.click();

      // 4. Fill the value, save (double-click to confirm), and close
      await page.getByTestId('tracker-input-default-form-change').waitFor({ state: 'visible', timeout: 30000 });
      await page.getByTestId('tracker-input-default-form-change').fill(value);
      await page.getByTestId('tracker-manual-entry-save-button').click();
      await page.getByTestId('tracker-manual-entry-save-button').click();
      await page.getByTestId('tracker-drawer-template-close-btn').click();

      // 5. Wait for the drawer to fully close before proceeding
      await page.waitForTimeout(1500);
      await page.waitForLoadState('domcontentloaded');
      console.log(`${trackerLabel}: added ${value}`);
    }

    // --- Add / Update Steps ---
    await addTrackerValue('Steps', 'Add steps', '10000');

    // --- Add / Update Exercise Minutes ---
    await addTrackerValue('Exercise minutes', 'Add exercise minutes', '55');

    // --- Add / Update Active Minutes ---
    await addTrackerValue('Active minutes', 'Add active minutes', '56');

    // --- Edit Steps (overwrite with a different value) ---
    await addTrackerValue('Steps', 'Add steps', '5000');

    // --- Final check ---
    await expect(page.getByTestId('connect-prompt-icon-button')).toBeVisible();
    console.log('Trackers test completed successfully');
  });
});

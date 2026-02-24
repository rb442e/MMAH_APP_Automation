// health-assessment-flow Test Implementation

import { test, expect } from '@playwright/test';
import { getOTPFromAPI } from '../commons/otp-retrieval';

test.describe('health-assessment-flow Test Implementation', () => {
  test('Complete user authentication flow with dynamic OTP retrieval', async ({ page, request, context }) => {

    await page.goto('/wellbeing/');

    // Click on Access via text to initiate phone number login
    await page.getByTestId('signInButtonViaText').click();

    // Fill in the phone number for OTP verification
    const phoneNumber = '2129840339';
    await page.getByRole('textbox', { name: 'Mobile Phone Number' }).fill(phoneNumber);
    await page.getByRole('button', { name: 'Continue' }).click();

    // Wait for navigation to OTP verification page
    console.log('Waiting for OTP verification page...');
    await page.waitForTimeout(3000);

    // Use the common OTP retrieval function
    const otpResult = await getOTPFromAPI(request, phoneNumber);

    console.log(`Using OTP from ${otpResult.source}: ${otpResult.otp}`);
    if (!otpResult.success) {
      console.log(`API failed: ${otpResult.errorMessage}`);
    }

    try {
      await page.getByRole('textbox', { name: 'Verification Code' }).waitFor({ state: 'visible', timeout: 10000 });
      await page.getByRole('textbox', { name: 'Verification Code' }).fill(otpResult.otp);
      console.log('Verification code filled');

      // Submit OTP
      await page.getByRole('button', { name: 'Continue' }).click();
      console.log('OTP submitted');

    } catch (error) {
      console.log('Failed to complete OTP flow:', (error as Error).message);
      throw error;
    }
    try {
      //Continue with the remaining flow after successful OTP submission
      await page.getByRole('textbox', { name: 'Month' }).fill('11');
      await page.getByRole('textbox', { name: 'Day' }).fill('14');
      await page.getByRole('textbox', { name: 'Year' }).fill('2000');
      await page.getByRole('button', { name: 'Continue' }).click();
      await page.getByTestId('skipnow').click();
      await page.getByRole('button', { name: 'Close popover' }).click();
      await page.getByTestId('profile-button').click();
      await page.getByRole('button', { name: 'View MH100 screen' }).click();
      await page.getByRole('button', { name: 'Retake HRA' }).click();
      await page.getByText('About You').click();
      await page.waitForTimeout(3000);
      await page.getByRole('button', { name: 'Click here to edit Is English' }).click();
      await page.locator('label').filter({ hasText: 'Yes' }).click();
      await page.getByRole('button', { name: 'Save' }).click();
      await page.getByRole('button', { name: 'Click here to edit How well' }).click();
      await page.locator('label').filter({ hasText: 'Very well' }).click();
      await page.getByRole('button', { name: 'Save' }).click();
      await page.getByTestId('hra-close-reviewid').click();

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.log('Filling date of birth failed:', errorMessage);
      throw new Error('Failed to fill date of birth fields after authentication');
    }


  });
});


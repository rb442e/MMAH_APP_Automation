import { Page, APIRequestContext } from '@playwright/test';
import { getOTPFromAPI } from './otp-retrieval';
import memberTestData from '../../data/member-test-data.json';

export interface MemberDOB {
  month: string;
  day: string;
  year: string;
}

export const MEMBERS: Record<string, MemberDOB> = memberTestData.members;

export async function signInWithOTP(
  page: Page,
  request: APIRequestContext,
  phoneNumber: string,
  dob?: MemberDOB
): Promise<void> {
  const resolvedDob = dob ?? MEMBERS[phoneNumber];
  if (!resolvedDob) {
    throw new Error(
      `No DOB found for phone "${phoneNumber}". ` +
      `Either add the member to the MEMBERS map in member-test-data.json or pass a dob argument.`
    );
  }
  // 1. Navigate to the wellbeing entry-point
  await page.goto('/wellbeing/', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('load').catch(() => {});  // don't hang if load never fires

  // 2. Initiate phone-number sign-in
  await page.getByTestId('signInButtonViaText').click();
  await page.getByRole('textbox', { name: 'Mobile Phone Number' }).fill(phoneNumber);
  //await page.getByRole('button', { name: 'Continue' }).click();
  //await page.locator('#_btn-passkey-code1').waitFor({ state: 'visible', timeout: 15000 });
  await page.locator('#_btn-passkey-code1').click();
  // 3. Wait for OTP page, retrieve code, and submit
  console.log('Waiting for OTP verification page…');
  await page.waitForTimeout(1000);

  const otpResult = await getOTPFromAPI(request, phoneNumber);
  console.log(`Using OTP from ${otpResult.source}: ${otpResult.otp}`);
  if (!otpResult.success) {
    console.log(`API failed: ${otpResult.errorMessage}`);
  }

  //await page.getByRole('textbox', { name: 'Verification Code' }).waitFor({ state: 'visible', timeout: 10000 });
  await page.getByRole('textbox', { name: 'Verification Code' }).fill(otpResult.otp);
  console.log('Verification code filled');

  await page.getByRole('button', { name: 'Continue' }).click();
  console.log('OTP submitted');

  // 4. Complete date-of-birth challenge
  await page.getByRole('textbox', { name: 'Month' }).fill(resolvedDob.month);
  await page.getByRole('textbox', { name: 'Day' }).fill(resolvedDob.day);
  await page.getByRole('textbox', { name: 'Year' }).fill(resolvedDob.year);
  await page.getByRole('button', { name: 'Continue' }).click();

  // 5. Dismiss onboarding modals (they may or may not appear)
  try {
    const skipBtn = page.getByTestId('skipnow');
    await skipBtn.waitFor({ state: 'visible', timeout: 8000 });
    await skipBtn.click();
    console.log('Dismissed "skip now" modal');
  } catch {
    console.log('"Skip now" modal did not appear — continuing');
  }

  try {
    const closePopover = page.getByRole('button', { name: 'Close popover' });
    await closePopover.waitFor({ state: 'visible', timeout: 5000 });
    await closePopover.click();
    console.log('Dismissed popover');
  } catch {
    console.log('Popover did not appear — continuing');
  }

  console.log('Sign-in with OTP completed successfully');
}

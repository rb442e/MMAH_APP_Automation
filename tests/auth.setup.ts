/**
 * Authentication setup – runs once before all dependent test projects.
 * Signs in via OTP and persists the authenticated browser state to a JSON file
 * so downstream tests can skip the login flow entirely.
 */


import { test as setup, expect } from '@playwright/test';
import { signInWithOTP, MEMBERS } from './commons/member-login';
import path from 'path';

// Canonical path where the authenticated storage state is saved.
// Other projects reference this same path via `storageState` in the config.
export const STORAGE_STATE = path.resolve(__dirname, '../data/.auth/user.json');

setup('authenticate via OTP', async ({ page, request }) => {
  const [phoneNumber] = Object.keys(MEMBERS);
  await signInWithOTP(page, request, phoneNumber);

  // Persist cookies + localStorage so subsequent tests start already logged-in
  await page.context().storageState({ path: STORAGE_STATE });
  console.log(`Storage state saved to ${STORAGE_STATE}`);
});

// spec: specs/todays-activities-test-plan.md
// seed: tests/auth.setup.ts

import { test, expect } from '@playwright/test';

test.describe('Health Checklist Comprehensive Suite', () => {
  test('Reward Activities Tab Testing', async ({ page }) => {
    // Navigate to the wellbeing journey page to access Today's activities
    await page.goto('https://nqa1.myactivehealth.com/wellbeing/my-journey/');
    
    // Wait for the page to fully load
    await new Promise(f => setTimeout(f, 3 * 1000));
    
    // Click on Health Checklist activity to navigate to the Health Checklist page
    await page.getByRole('button', { name: 'Health Checklist chevron right' }).click();

    // 1. Explore Reward Activities tab (default selected)
    // expect: Tab is active by default
    await expect(page.getByRole('tab', { name: 'Reward Activities' })).toBeVisible();
    
    // expect: Header shows 'Complete tasks and earn rewards'
    await expect(page.getByText('Complete tasks and earn rewards')).toBeVisible();
    
    // expect: Description explains reward system
    await expect(page.getByText('Earn rewards, and stay motivated on your path to better habits.')).toBeVisible();
    
    // expect: Filter options 'Show: Active' and 'Sort: Default' are available
    await expect(page.getByRole('button', { name: 'Show: Active' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sort: Default' })).toBeVisible();

    // 2. Review all available reward activities
    // expect: Learning activities (5 points each for onboarding)
    await expect(page.getByText('5 Available')).toBeVisible();
    
    // expect: Mental Health Check-In (75 points)
    await expect(page.getByText('Complete your Mental Health Check-In')).toBeVisible();
    await expect(page.getByText('75 Available')).toBeVisible();
    
    // expect: Health screenings (1,500 points each): Dental Exam, Vision Exam, Immunization
    await expect(page.getByText('Dental Exam')).toBeVisible();
    await expect(page.getByText('Vision Exam')).toBeVisible();
    await expect(page.getByText('Immunization')).toBeVisible();
    await expect(page.getByText('1,500 Available')).toBeVisible();
    
    // expect: Biometric Screening (1,500 points)
    await expect(page.getByText('Get a Biometric Screening (Quest)')).toBeVisible();
    
    // expect: Challenge activities (50-3,000 points)
    await expect(page.getByText('Complete a Personal Challenge')).toBeVisible();
    await expect(page.getByText('Join a Team Challenge')).toBeVisible();
    
    // expect: All activities show due dates (July 31, 2026)
    await expect(page.getByText('July 31, 2026')).toBeVisible();

    // 3. Test filtering and sorting functionality
    // expect: 'Show: Active' filter works correctly
    await page.getByRole('button', { name: 'Show: Active' }).click();
    await expect(page.getByRole('menuitem', { name: 'Active' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Pending' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Completed' })).toBeVisible();
    
    // expect: 'Sort: Default' provides logical ordering
    await page.getByRole('button', { name: 'Sort: Default' }).click();
    await expect(page.getByRole('menuitem', { name: 'Default' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Reward type' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Reward value' })).toBeVisible();

    // 4. Click on individual reward activities
    await page.getByRole('button', { name: 'Go to Learn about Explore' }).click();
    
    // expect: Each activity opens detailed information
    await expect(page.getByHeading('Take charge of your health')).toBeVisible();
    
    // expect: Point values are clearly displayed
    await expect(page.getByText('5 Available')).toBeVisible();
    
    // expect: Reward types (Gift Cards, Health Savings Account, etc.) are specified
    await expect(page.getByText('Gift Cards')).toBeVisible();
    
    // expect: Action buttons are functional
    await expect(page.getByRole('button', { name: 'Learn about Explore' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Why is this task in my checklist?' })).toBeVisible();
    
    // Close the activity detail view to return to main checklist
    await page.getByRole('button', { name: 'Close' }).click();
  });
});
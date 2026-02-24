import {test as base} from '@playwright/test';

export type TestOptions = {
  // Add any custom options you want to use in your tests here
  globalQAURL: string;
};

export const test = base.extend<TestOptions>({
  // You can set up any fixtures or custom options here if needed
    globalQAURL: ['', {option: true}],
});
export const TEST_CONFIG = {
  // URLs
  MAIN_APP_URL: 'https://nqa1.myactivehealth.com/wellbeing/',
  OTP_TOOL_URL: 'https://internal-ahm.dev.cvshealth.com/tools/otp-genie/',
  
  // Test Data
  PHONE_NUMBER: '2129840339',
  DATE_OF_BIRTH: {
    MONTH: '11',
    DAY: '14',
    YEAR: '2000'
  },
  
  // OTP Configuration
  OTP_FALLBACK: '123456',
  ENVIRONMENT: '🧪 QA',
  
  // Timeouts (in milliseconds)
  TIMEOUTS: {
    PAGE_LOAD: 3000,
    OTP_EXTRACTION: 10000,
    OTP_COPY: 5000,
    NAVIGATION: 10000,
    FORM_INTERACTION: 10000,
    AUTHENTICATION: 5000,
    GENERAL_WAIT: 3000
  },
  
  // Selectors and Test IDs
  SELECTORS: {
    SIGN_IN_BUTTON: 'signInButtonViaText',
    ENVIRONMENT_DROPDOWN: '#env',
    SKIP_PASSKEY_BUTTON: 'skipnow',
    MAIN_SELECTOR: 'main'
  },
  
  // Text Content
  TEXT_PATTERNS: {
    OTP_PATTERN: /Your OTP is:/,
    OTP_REGEX: /Your OTP is:\s*(\d{6})/i,
    FALLBACK_OTP_REGEX: /\b\d{6}\b/,
    INVALID_CODE_TEXT: /Code is invalid/,
    WELLBEING_URL_PATTERN: /wellbeing/,
    VALIDATE_URL_PATTERN: /wellbeing\/validate/,
    PASSKEY_URL_PATTERN: /passkeys\/create/,
    VERIFICATION_PAGE_PATTERN: /passwordless-sms-challenge/,
    MYACTIVEHEALTH_URL_PATTERN: /myactivehealth\.com/,
    TITLE_PATTERN: /Active Health Management/
  },
  
  // Form Field Names
  FORM_FIELDS: {
    PHONE_INPUT: 'Mobile Phone Number',
    VERIFICATION_CODE: 'Verification Code',
    OTP_TOOL_PHONE: 'phone number or email address',
    MONTH: 'Month',
    DAY: 'Day',
    YEAR: 'Year'
  },
  
  // Button Names
  BUTTONS: {
    CONTINUE: 'Continue',
    GET_OTP: 'Get OTP',
    COPY_OTP: 'Copy OTP',
    RESEND: 'Resend'
  },
  
  // Console Messages
  MESSAGES: {
    OTP_EXTRACTION_FAILED: 'OTP extraction failed:',
    COPY_OTP_FAILED: 'Copy OTP failed:',
    OTP_VERIFICATION_FAILED: 'OTP verification failed, trying to resend...',
    NAVIGATION_CHECK_FAILED: 'Navigation check failed:',
    STILL_ON_VERIFICATION: 'Still on verification page, authentication may have failed',
    BIRTH_DATE_FAILED: 'Birth date form interaction failed:',
    RETRIEVED_OTP: 'Retrieved OTP:',
    URL_AFTER_OTP: 'URL after OTP submission:',
    URL_AFTER_VERIFICATION: 'Current URL after OTP verification:',
    URL_AFTER_DOB: 'URL after date of birth:',
    FINAL_URL: 'Final URL after authentication:'
  },
  
  // Error Messages
  ERRORS: {
    OTP_VERIFICATION_FAILED: 'OTP verification failed - still on verification page',
    BIRTH_DATE_FORM_FAILED: 'Could not interact with birth date form. Current URL:'
  }
};
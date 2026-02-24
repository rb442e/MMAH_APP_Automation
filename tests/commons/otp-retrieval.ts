import { APIRequestContext } from '@playwright/test';

// Type definitions for API responses
export interface OTPApiResponse {
  otp: string;
  success: boolean;
  message?: string;
}

export interface OTPRequestResult {
  success: boolean;
  otp: string;
  errorMessage?: string;
  source: 'api' | 'fallback';
}

/**
 * Common function to retrieve OTP from API with fallback handling
 * @param request - Playwright APIRequestContext for making HTTP requests
 * @param phoneNumber - Phone number to get OTP for
 * @param fallbackOtp - Fallback OTP to use if API fails (default: '000000')
 * @param timeout - Request timeout in milliseconds (default: 10000)
 * @returns Promise<OTPRequestResult> - Result containing OTP and success status
 */
export async function getOTPFromAPI(
  request: APIRequestContext,
  phoneNumber: string,
  fallbackOtp: string = '000000',
  timeout: number = 10000
): Promise<OTPRequestResult> {
  console.log(`Calling OTP API for phone: ${phoneNumber}`);
  
  try {
    // Make API request with timeout
    const data = await request.get(
      `${process.env.OTP_RETRIEVAL_URL}/${phoneNumber}`,
      { timeout }
    );
    
    console.log(`API response status: ${data.status()}`);
    
    if (data.ok()) {
      const responseBody: OTPApiResponse = await data.json();
      console.log('API response body:', responseBody);
      
      if (responseBody && responseBody.otp) {
        console.log(`OTP retrieved from API: ${responseBody.otp}`);
        return {
          success: true,
          otp: responseBody.otp,
          source: 'api'
        };
      } else {
        console.log('No OTP found in API response, using fallback');
        return {
          success: false,
          otp: fallbackOtp,
          errorMessage: 'No OTP found in API response',
          source: 'fallback'
        };
      }
    } else {
      console.log(`API request failed with status: ${data.status()}`);
      return {
        success: false,
        otp: fallbackOtp,
        errorMessage: `API request failed with status: ${data.status()}`,
        source: 'fallback'
      };
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.log(`API call failed: ${errorMessage}`);
    console.log(`Using fallback OTP: ${fallbackOtp}`);
    
    return {
      success: false,
      otp: fallbackOtp,
      errorMessage,
      source: 'fallback'
    };
  }
}


// Export default function for convenience
export default getOTPFromAPI;
export const base44 = {
  auth: {
    resetPasswordRequest: async (email) => {
      console.log(`Password reset requested for ${email}`);
      return Promise.resolve();
    },
    loginViaEmailPassword: async (email, password) => {
      console.log(`Login attempt for ${email}`);
      return Promise.resolve({ email });
    },
    loginWithProvider: (provider, redirectUrl) => {
      console.log(`Login with provider ${provider}`);
      window.location.href = redirectUrl;
    },
    register: async ({ email, password }) => {
      console.log(`Registering ${email}`);
      return Promise.resolve({ email });
    },
    verifyOtp: async ({ email, otpCode }) => {
      console.log(`Verifying OTP ${otpCode} for ${email}`);
      return Promise.resolve({ access_token: "fake-token" });
    },
    resendOtp: async (email) => {
      console.log(`Resending OTP to ${email}`);
      return Promise.resolve();
    },
    resetPassword: async ({ resetToken, newPassword }) => {
      console.log(`Resetting password with token ${resetToken}`);
      return Promise.resolve();
    },
    setToken: (token) => {
      console.log(`Token set: ${token}`);
      window.localStorage.setItem("authToken", token);
    }
  }
};

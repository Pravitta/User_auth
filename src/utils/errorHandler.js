// Custom error handler - Never expose Firebase error messages directly
// Maps Firebase error codes to user-friendly messages

const FIREBASE_ERROR_CODES = {
  "auth/invalid-email": "The email address is not valid",
  "auth/user-disabled": "This account has been disabled. Please contact support",
  "auth/user-not-found": "No account found with this email address",
  "auth/wrong-password": "Incorrect password. Please try again",
  "auth/email-already-in-use": "An account with this email already exists",
  "auth/weak-password": "Password is too weak. Please choose a stronger password",
  "auth/network-request-failed": "Network error. Please check your connection and try again",
  "auth/too-many-requests": "Too many failed attempts. Please try again later",
  "auth/invalid-credential": "Invalid email or password. Please check your credentials",
  "auth/operation-not-allowed": "This sign-in method is not enabled",
  "auth/requires-recent-login": "Please log out and log in again to complete this action",
};

/**
 * Converts Firebase error codes to user-friendly messages
 * @param {Error} error - Firebase error object
 * @returns {string} User-friendly error message
 */
export function getErrorMessage(error) {
  // If it's already a user-friendly message, return it
  if (typeof error === "string") {
    return error;
  }

  // Handle Firebase Auth errors
  if (error?.code && FIREBASE_ERROR_CODES[error.code]) {
    return FIREBASE_ERROR_CODES[error.code];
  }

  // Handle Firestore errors
  if (error?.code === "permission-denied") {
    return "You don't have permission to perform this action";
  }

  if (error?.code === "unavailable") {
    return "Service temporarily unavailable. Please try again later";
  }

  // Handle network errors
  if (error?.message?.includes("network") || error?.message?.includes("Network")) {
    return "Network error. Please check your connection and try again";
  }

  // Generic fallback - never expose technical error details
  return "An unexpected error occurred. Please try again";
}

/**
 * Extracts error message from various error formats
 */
export function extractErrorMessage(error) {
  if (!error) return "An unexpected error occurred";

  // If it's a string, return it
  if (typeof error === "string") return error;

  // If it has a message property
  if (error.message) return getErrorMessage(error);

  // If it has a code property (Firebase error)
  if (error.code) return getErrorMessage(error);

  // Fallback
  return "An unexpected error occurred. Please try again";
}

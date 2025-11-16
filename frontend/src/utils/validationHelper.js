/**
 * Helper functions for handling validation errors from API responses
 */

/**
 * Extract validation errors from API error response
 * @param {Error} error - Axios error object
 * @returns {Object} - Object with field names as keys and error messages as values
 */
export const extractValidationErrors = (error) => {
  if (!error.response?.data?.error?.details) {
    return {};
  }

  const details = error.response.data.error.details;
  const errors = {};

  if (Array.isArray(details)) {
    details.forEach(err => {
      if (err.param) {
        errors[err.param] = err.msg || err.message || 'Invalid value';
      }
    });
  }

  return errors;
};

/**
 * Merge validation errors with existing form errors
 * @param {Object} currentErrors - Current form errors
 * @param {Object} apiErrors - Errors from API response
 * @returns {Object} - Merged errors object
 */
export const mergeValidationErrors = (currentErrors, apiErrors) => {
  return {
    ...currentErrors,
    ...apiErrors,
  };
};

/**
 * Check if error response contains validation errors
 * @param {Error} error - Axios error object
 * @returns {boolean}
 */
export const hasValidationErrors = (error) => {
  return error.response?.status === 400 && 
         error.response?.data?.error?.details;
};

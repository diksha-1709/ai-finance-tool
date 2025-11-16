import axios from 'axios';
import { toast } from 'react-toastify';
import { mockApi, MOCK_MODE } from './mockApi';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Enable mock mode if VITE_USE_MOCK_API is set to 'true'
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API === 'true' || MOCK_MODE;

// Maximum number of retry attempts for failed requests
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000; // 1 second

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Helper function to delay execution
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to determine if request should be retried
const shouldRetry = (error) => {
  // Retry on network errors or 5xx server errors
  if (!error.response) return true; // Network error
  if (error.response.status >= 500) return true; // Server error
  return false;
};

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Initialize retry count
    config.retryCount = config.retryCount || 0;
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling and retry logic
api.interceptors.response.use(
  (response) => {
    // Success response - return as is
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized - token expired or invalid
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Clear auth state and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Emit event for AuthContext to update
      window.dispatchEvent(new Event('auth-logout'));
      
      // Show toast notification
      toast.error('Session expired. Please log in again.');
      
      // Redirect to login page
      setTimeout(() => {
        window.location.href = '/login';
      }, 1000);
      
      return Promise.reject(error);
    }

    // Retry logic for network errors and server errors
    if (shouldRetry(error) && originalRequest.retryCount < MAX_RETRIES) {
      originalRequest.retryCount += 1;
      
      // Show retry notification
      if (originalRequest.retryCount === 1) {
        toast.info(`Connection issue. Retrying... (${originalRequest.retryCount}/${MAX_RETRIES})`);
      }
      
      // Wait before retrying
      await delay(RETRY_DELAY * originalRequest.retryCount);
      
      // Retry the request
      return api(originalRequest);
    }

    // Handle different error types and show appropriate messages
    handleErrorResponse(error);
    
    return Promise.reject(error);
  }
);

// Helper function to handle error responses and show user-friendly messages
const handleErrorResponse = (error) => {
  if (!error.response) {
    // Network error
    toast.error('Network error. Please check your connection and try again.');
    return;
  }

  const status = error.response.status;
  const errorData = error.response.data?.error;

  switch (status) {
    case 400:
      // Bad request - validation errors
      if (errorData?.details) {
        // Handle validation errors
        const validationErrors = errorData.details;
        if (Array.isArray(validationErrors)) {
          validationErrors.forEach(err => {
            toast.error(err.msg || err.message || 'Validation error');
          });
        } else {
          toast.error(errorData.message || 'Invalid request data');
        }
      } else {
        toast.error(errorData?.message || 'Invalid request data');
      }
      break;

    case 403:
      // Forbidden
      toast.error('You do not have permission to perform this action.');
      break;

    case 404:
      // Not found
      toast.error(errorData?.message || 'Resource not found');
      break;

    case 409:
      // Conflict
      toast.error(errorData?.message || 'Resource already exists');
      break;

    case 429:
      // Too many requests
      toast.error('Too many requests. Please try again later.');
      break;

    case 500:
    case 502:
    case 503:
    case 504:
      // Server errors
      toast.error('Server error. Please try again later.');
      break;

    default:
      // Generic error
      toast.error(errorData?.message || 'An unexpected error occurred');
  }
};

// Helper function to extract validation errors for inline display
export const getValidationErrors = (error) => {
  if (!error.response?.data?.error?.details) {
    return {};
  }

  const details = error.response.data.error.details;
  const errors = {};

  if (Array.isArray(details)) {
    details.forEach(err => {
      if (err.param) {
        errors[err.param] = err.msg || err.message;
      }
    });
  }

  return errors;
};

// Helper function to show success toast
export const showSuccess = (message) => {
  toast.success(message);
};

// Helper function to show error toast
export const showError = (message) => {
  toast.error(message);
};

// Helper function to show info toast
export const showInfo = (message) => {
  toast.info(message);
};

export default api;

// ============================================
// API FUNCTIONS WITH MOCK SUPPORT
// ============================================

// Authentication APIs
export const login = async (email, password) => {
  if (USE_MOCK) {
    const result = await mockApi.login(email, password);
    showSuccess('Login successful!');
    return result;
  }
  const response = await api.post('/api/auth/login', { email, password });
  showSuccess('Login successful!');
  return response.data;
};

export const register = async (email, password) => {
  if (USE_MOCK) {
    const result = await mockApi.register(email, password);
    showSuccess('Registration successful!');
    return result;
  }
  const response = await api.post('/api/auth/register', { email, password });
  showSuccess('Registration successful!');
  return response.data;
};

// Expense APIs
export const getExpenses = async (month) => {
  if (USE_MOCK) {
    return await mockApi.getExpenses(month);
  }
  const response = await api.get('/api/expenses', { params: { month } });
  return response.data;
};

export const createExpense = async (expenseData) => {
  if (USE_MOCK) {
    const result = await mockApi.createExpense(expenseData);
    showSuccess('Expense created successfully!');
    return result;
  }
  const response = await api.post('/api/expenses', expenseData);
  showSuccess('Expense created successfully!');
  return response.data;
};

export const updateExpense = async (id, expenseData) => {
  if (USE_MOCK) {
    const result = await mockApi.updateExpense(id, expenseData);
    showSuccess('Expense updated successfully!');
    return result;
  }
  const response = await api.put(`/api/expenses/${id}`, expenseData);
  showSuccess('Expense updated successfully!');
  return response.data;
};

export const deleteExpense = async (id) => {
  if (USE_MOCK) {
    const result = await mockApi.deleteExpense(id);
    showSuccess('Expense deleted successfully!');
    return result;
  }
  const response = await api.delete(`/api/expenses/${id}`);
  showSuccess('Expense deleted successfully!');
  return response.data;
};

// Budget APIs
export const getBudget = async (month) => {
  if (USE_MOCK) {
    return await mockApi.getBudget(month);
  }
  const response = await api.get('/api/budget', { params: { month } });
  return response.data;
};

export const createBudget = async (budgetData) => {
  if (USE_MOCK) {
    const result = await mockApi.createBudget(budgetData);
    showSuccess('Budget created successfully!');
    return result;
  }
  const response = await api.post('/api/budget', budgetData);
  showSuccess('Budget created successfully!');
  return response.data;
};

export const updateBudget = async (id, budgetData) => {
  if (USE_MOCK) {
    const result = await mockApi.updateBudget(id, budgetData);
    showSuccess('Budget updated successfully!');
    return result;
  }
  const response = await api.put(`/api/budget/${id}`, budgetData);
  showSuccess('Budget updated successfully!');
  return response.data;
};

// Dashboard API
export const getDashboard = async (month) => {
  if (USE_MOCK) {
    return await mockApi.getDashboard(month);
  }
  const response = await api.get('/api/dashboard', { params: { month } });
  return response.data;
};

// Export mock mode status for debugging
export const isMockMode = () => USE_MOCK;

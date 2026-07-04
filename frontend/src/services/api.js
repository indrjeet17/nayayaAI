import axios from 'axios';
import * as mockDb from '../utils/mockData';

// API client configuration
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor (attach token if available)
API.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem('nyaya-user');
    if (user) {
      const { token } = JSON.parse(user);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor (custom global error handling)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error Response:', error.response || error.message);
    return Promise.reject(error);
  }
);

// Mock implementation helper for hackathon/development
const mockDelay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  login: async (email, password) => {
    await mockDelay(600);
    // Return mock successful login
    let role = 'citizen';
    if (email.startsWith('lawyer')) role = 'lawyer';
    if (email.startsWith('admin')) role = 'admin';

    return {
      token: 'jwt_mock_token_' + Math.random().toString(36).substring(2),
      user: {
        id: 'usr_1',
        name: email.startsWith('lawyer') ? 'Adv. Rohan Sharma' : email.startsWith('admin') ? 'Admin User' : 'Aarav Patel',
        email,
        role,
      },
    };
  },
  signup: async (userData) => {
    await mockDelay(700);
    return {
      success: true,
      user: {
        id: 'usr_new',
        ...userData,
      },
    };
  },
};

export const chatService = {
  getThreads: async () => {
    await mockDelay(300);
    return mockDb.mockThreads;
  },
  sendMessage: async (messageText, threadId) => {
    await mockDelay(800);
    return {
      response: "Mocked AI response text.",
      timestamp: new Date().toISOString(),
    };
  },
};

export const docService = {
  getRecentDocs: async () => {
    await mockDelay(400);
    return mockDb.mockRecentDocuments;
  },
  generateDoc: async (type, formData) => {
    await mockDelay(1200);
    // Simulate generation of doc text
    return {
      id: 'doc_' + Date.now(),
      title: `${type} - Draft`,
      content: `### LEGAL DOCUMENT DRAFT: ${type.toUpperCase()}
Date: ${new Date().toLocaleDateString()}
Subject: Complaint/Filing regarding client requirements.

This legal draft is created under the provisions of applicable civil and criminal laws.

**PARTIES:**
1. Complainant/Applicant: ${formData.complainantName || '[Name]'}
   Address: ${formData.complainantAddress || '[Address]'}
   
2. Respondent/Opposite Party: ${formData.respondentName || '[Name]'}
   Address: ${formData.respondentAddress || '[Address]'}

**STATEMENT OF FACTS:**
${formData.facts || 'Details not provided.'}

**RELIEF CLAIMED:**
The Complainant prays for appropriate reliefs, damages, and costs.

Signed,
______________________
Complainant`,
    };
  },
};

export const articlesService = {
  getArticles: async () => {
    await mockDelay(300);
    return mockDb.mockArticles;
  },
  bookmarkArticle: async (id) => {
    await mockDelay(200);
    return { success: true };
  },
};

export const ocrService = {
  scanDocument: async (file) => {
    await mockDelay(1800);
    return {
      text: `RENTAL AGREEMENT
This agreement made on 15th June 2026 between LANDLORD Rajesh Kumar, residing at Flat 402, Green Avenue, Mumbai (Lessor), and TENANT Aarav Patel, residing at Sion, Mumbai (Lessee).

TERMS AND CONDITIONS:
1. The lease duration is 11 months commencing from 1st July 2026.
2. The Lessee agrees to pay a monthly rent of Rs. 25,000 (Twenty-Five Thousand only).
3. The security deposit is Rs. 1,000,000 (One Lakh only) refundable upon termination.
4. Maintenance charges of Rs. 3,000 shall be paid by the Tenant.`,
      confidence: 96.5,
    };
  },
};

export const lawyerService = {
  getLawyers: async (specialization = '') => {
    await mockDelay(400);
    if (!specialization) return mockDb.mockLawyers;
    return mockDb.mockLawyers.filter(
      (l) => l.specialization.toLowerCase().includes(specialization.toLowerCase())
    );
  },
  bookAppointment: async (lawyerId, date, time) => {
    await mockDelay(500);
    return { success: true, bookingId: 'bk_' + Math.random().toString(36).substring(2, 9) };
  },
};

export const mapsService = {
  getNearbyServices: async (type = 'all') => {
    await mockDelay(500);
    if (type === 'all') return mockDb.mockNearbyServices;
    return mockDb.mockNearbyServices.filter((s) => s.type === type);
  },
};

export default API;

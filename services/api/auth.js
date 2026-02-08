/**
 * Mock API Service for Authentication
 */

const MOCK_DELAY = 1000;

export const authApi = {
    /**
     * Authenticate user (for demo purposes)
     * @param {string} phone 
     * @param {string} pin 
     * @returns {Promise<Object>} User profile
     */
    login: async (phone, pin) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (pin === '1234') {
                    resolve({
                        id: 'user-1',
                        name: 'Kwame',
                        phone: phone,
                        isAuthenticated: true,
                        token: 'mock-jwt-token-xyz',
                    });
                } else {
                    reject(new Error('Invalid PIN'));
                }
            }, MOCK_DELAY);
        });
    },

    /**
     * Logout user
     */
    logout: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ success: true });
            }, 500);
        });
    },

    /**
     * Get User Profile
     */
    getProfile: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    id: 'user-1',
                    name: 'Kwame',
                    phone: '+233 24 123 4567',
                    disciplineScore: 85,
                });
            }, MOCK_DELAY);
        });
    }
};

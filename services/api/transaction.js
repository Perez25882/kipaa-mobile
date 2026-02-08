/**
 * Mock API Service for Transactions
 * 
 * This file simulates backend interaction. 
 * Replace the mock implementations with actual API calls (axios/fetch) when the backend is ready.
 */

const MOCK_DELAY = 800; // Simulate network latency

const mockTransactions = [
    {
        id: 'tx-1',
        type: 'EXPENSE',
        amount: 50,
        category: 'FOOD',
        description: 'Jollof & Chicken',
        timestamp: Date.now() - 1000 * 60 * 30, // 30 mins ago
    },
    {
        id: 'tx-2',
        type: 'INCOME',
        amount: 500,
        category: 'SALARY',
        description: 'project payment',
        timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
    },
    {
        id: 'tx-3',
        type: 'EXPENSE',
        amount: 20,
        category: 'TRANSPORT',
        description: 'Uber Ride',
        timestamp: Date.now() - 1000 * 60 * 60 * 5, // 5 hours ago
    },
];

export const transactionApi = {
    /**
     * Fetch all user transactions
     * @returns {Promise<Array>} List of transactions
     */
    fetchTransactions: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([...mockTransactions]);
            }, MOCK_DELAY);
        });
    },

    /**
     * Create a new transaction
     * @param {Object} data - { amount, type, category, description }
     * @returns {Promise<Object>} Created transaction
     */
    createTransaction: async (data) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newTx = {
                    id: `tx-${Date.now()}`,
                    timestamp: Date.now(),
                    ...data,
                };
                resolve(newTx);
            }, MOCK_DELAY);
        });
    },

    /**
     * get current wallet balance
     * @returns {Promise<Object>} { current, protected }
     */
    fetchBalance: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    current: 1250.00,
                    protected: 450.00,
                });
            }, MOCK_DELAY);
        });
    }
};

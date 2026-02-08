/**
 * Mock API Service for Notifications
 */

const MOCK_DELAY = 600;

export const notificationApi = {
    /**
     * Fetch user notifications
     * @returns {Promise<Array>} List of notifications
     */
    fetchNotifications: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: 'notif-1',
                        title: 'Funds Protected',
                        message: 'You successfully moved GH₵50 to your Protected Pool.',
                        timestamp: Date.now() - 1000 * 60 * 10, // 10 mins ago
                        read: false,
                    },
                    {
                        id: 'notif-2',
                        title: 'Spending Warning',
                        message: 'Your buffer is getting low. Consider slowing down.',
                        timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
                        read: true,
                    },
                ]);
            }, MOCK_DELAY);
        });
    },

    /**
     * Mark notification as read
     * @param {string} id 
     */
    markAsRead: async (id) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ success: true, id });
            }, 300);
        });
    }
};

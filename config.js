// Platform-specific action configurations
const PLATFORM_ACTIONS = {
  ios: {
    swipeNext: { 
      audioFiles: ['swipe-next.mp3'], 
      duration: 5000, 
      emoji: '👇' 
    },
    swipePrevious: {
      audioFiles: ['swipe-previous.mp3'],
      duration: 5000,
      minInterval: 4,
      maxInterval: 7,
      emoji: '👆',
    },
    likePost: {
      audioFiles: ['like-post.mp3'],
      duration: 1500,
      minInterval: 4,
      maxInterval: 7,
      emoji: '❤️',
    },
    savePost: {
      audioFiles: ['save-post.mp3'], 
      duration: 5000, 
      minInterval: 4, 
      maxInterval: 7, 
      emoji: '💾',
    },
    openComments: {
      audioFiles: ['open-comments.mp3'], 
      duration: 7000, 
      minInterval: 4, 
      maxInterval: 7, 
      emoji: '💬',
    },
    openProfile: {
      audioFiles: ['open-profile.mp3'], 
      duration: 7000, 
      minInterval: 10, 
      maxInterval: 15, 
      emoji: '👤',
      enabled: false, // Disabled by default
    },
    openShop: {
      audioFiles: ['open-shop.mp3'], 
      duration: 15000, 
      minInterval: 30, 
      maxInterval: 35, 
      emoji: '🛍️',
      enabled: false, // Disabled by default
    },
    openInbox: {
      audioFiles: ['open-inbox.mp3'], 
      duration: 15000, 
      minInterval: 30, 
      maxInterval: 35, 
      emoji: '📥',
      enabled: false, // Disabled by default
    },
  },
  android: {
    swipeNext: { 
      audioFiles: ['swipe-up.mp3'], 
      duration: 5000, 
      emoji: '👇' 
    },
    swipePrevious: {
      audioFiles: ['swipe-down.mp3'],
      duration: 5000,
      minInterval: 4,
      maxInterval: 7,
      emoji: '👆',
    },
    likePost: {
      audioFiles: ['tap-like.mp3'],
      duration: 1500,
      minInterval: 4,
      maxInterval: 7,
      emoji: '❤️',
    },
    savePost: {
      audioFiles: ['tap-favorites.mp3'], 
      duration: 5000, 
      minInterval: 4, 
      maxInterval: 7, 
      emoji: '💾',
    },
    openComments: {
      audioFiles: ['tap-comments.mp3', 'tap-close.mp3'], 
      audioDelays: [0, 4000], // Play tap-close.mp3 after 4 seconds
      duration: 7000, 
      minInterval: 4, 
      maxInterval: 7, 
      emoji: '💬',
    },
    finalAction: {
      audioFiles: ['open-settings.mp3'], // opens settings so we can exit Tiktok cleanly. 
      duration: 3000, 
      emoji: '🏠',
    },
  }
};

module.exports = { PLATFORM_ACTIONS }; 
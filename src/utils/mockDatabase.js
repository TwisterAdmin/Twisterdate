/**
 * Mock Database for Twister Game Application
 * Simulates a real database with in-memory storage
 */

class MockDatabase {
  constructor() {
    this.users = new Map();
    this.gameStats = new Map();
    this.tournaments = new Map();
    this.achievements = new Map();
    
    // Initialize with some sample data
    this.initializeSampleData();
  }

  /**
   * Initialize database with sample users and data
   */
  initializeSampleData() {
    // Sample users
    const sampleUsers = [
      {
        name: 'Demo User',
        email: 'demo@twister.com',
        password: 'demo123',
        authMethod: 'email',
        avatar: 'https://via.placeholder.com/150/FF6B6B/FFFFFF?text=DU'
      },
      {
        name: 'Test Player',
        email: 'test@twister.com',
        password: 'test123',
        authMethod: 'email',
        avatar: 'https://via.placeholder.com/150/4ECDC4/FFFFFF?text=TP'
      }
    ];

    sampleUsers.forEach(userData => {
      this.createUser(userData);
    });

    // Sample achievements
    const sampleAchievements = [
      {
        id: 'first_game',
        name: 'First Twist',
        description: 'Play your first game of Twister',
        icon: '🎮',
        points: 10
      },
      {
        id: 'win_streak',
        name: 'Winning Streak',
        description: 'Win 5 games in a row',
        icon: '🔥',
        points: 50
      },
      {
        id: 'tournament_winner',
        name: 'Tournament Champion',
        description: 'Win a tournament',
        icon: '🏆',
        points: 100
      }
    ];

    sampleAchievements.forEach(achievement => {
      this.achievements.set(achievement.id, achievement);
    });
  }

  /**
   * Generate unique ID
   * @returns {string} Unique identifier
   */
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  /**
   * Create a new user
   * @param {Object} userData - User data
   * @returns {Object} Created user
   */
  createUser(userData) {
    const id = this.generateId();
    const now = new Date().toISOString();
    
    const user = {
      id,
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: userData.password, // In real app, this would be hashed
      authMethod: userData.authMethod || 'email',
      avatar: userData.avatar || `https://via.placeholder.com/150/FF6B6B/FFFFFF?text=${userData.name.charAt(0).toUpperCase()}`,
      createdAt: now,
      updatedAt: now,
      lastLogin: now,
      isActive: true,
      preferences: {
        theme: 'rainbow',
        notifications: true,
        soundEffects: true,
        difficulty: 'medium'
      },
      stats: {
        gamesPlayed: 0,
        gamesWon: 0,
        totalScore: 0,
        longestStreak: 0,
        currentStreak: 0,
        averageGameTime: 0,
        favoriteColor: null
      },
      achievements: [],
      friends: [],
      level: 1,
      experience: 0
    };

    this.users.set(id, user);
    
    // Initialize game stats
    this.gameStats.set(id, {
      userId: id,
      totalGames: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      bestTime: null,
      worstTime: null,
      gameHistory: []
    });

    return { ...user, password: undefined }; // Don't return password
  }

  /**
   * Get user by ID
   * @param {string} id - User ID
   * @returns {Object|null} User data
   */
  getUserById(id) {
    const user = this.users.get(id);
    if (user) {
      return { ...user, password: undefined };
    }
    return null;
  }

  /**
   * Get user by email
   * @param {string} email - User email
   * @returns {Object|null} User data
   */
  getUserByEmail(email) {
    const normalizedEmail = email.toLowerCase();
    for (const user of this.users.values()) {
      if (user.email === normalizedEmail) {
        return { ...user, password: undefined };
      }
    }
    return null;
  }

  /**
   * Authenticate user with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Object|null} User data if authenticated
   */
  authenticateUser(email, password) {
    const normalizedEmail = email.toLowerCase();
    for (const user of this.users.values()) {
      if (user.email === normalizedEmail && user.password === password) {
        return { ...user, password: undefined };
      }
    }
    return null;
  }

  /**
   * Update user data
   * @param {string} id - User ID
   * @param {Object} updates - Data to update
   * @returns {Object|null} Updated user data
   */
  updateUser(id, updates) {
    const user = this.users.get(id);
    if (!user) return null;

    const updatedUser = {
      ...user,
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.users.set(id, updatedUser);
    return { ...updatedUser, password: undefined };
  }

  /**
   * Delete user
   * @param {string} id - User ID
   * @returns {boolean} Success status
   */
  deleteUser(id) {
    const deleted = this.users.delete(id);
    if (deleted) {
      this.gameStats.delete(id);
    }
    return deleted;
  }

  /**
   * Get all users (admin function)
   * @returns {Array} Array of users
   */
  getAllUsers() {
    return Array.from(this.users.values()).map(user => ({
      ...user,
      password: undefined
    }));
  }

  /**
   * Get user game statistics
   * @param {string} userId - User ID
   * @returns {Object|null} Game statistics
   */
  getUserStats(userId) {
    return this.gameStats.get(userId) || null;
  }

  /**
   * Update user game statistics
   * @param {string} userId - User ID
   * @param {Object} gameResult - Game result data
   * @returns {Object} Updated statistics
   */
  updateGameStats(userId, gameResult) {
    const stats = this.gameStats.get(userId) || {
      userId,
      totalGames: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      bestTime: null,
      worstTime: null,
      gameHistory: []
    };

    stats.totalGames++;
    stats.gameHistory.push({
      ...gameResult,
      timestamp: new Date().toISOString()
    });

    // Update win/loss/draw counts
    if (gameResult.result === 'win') {
      stats.wins++;
    } else if (gameResult.result === 'loss') {
      stats.losses++;
    } else {
      stats.draws++;
    }

    // Update best/worst times
    if (gameResult.duration) {
      if (!stats.bestTime || gameResult.duration < stats.bestTime) {
        stats.bestTime = gameResult.duration;
      }
      if (!stats.worstTime || gameResult.duration > stats.worstTime) {
        stats.worstTime = gameResult.duration;
      }
    }

    // Keep only last 100 games in history
    if (stats.gameHistory.length > 100) {
      stats.gameHistory = stats.gameHistory.slice(-100);
    }

    this.gameStats.set(userId, stats);

    // Update user stats as well
    const user = this.users.get(userId);
    if (user) {
      user.stats.gamesPlayed = stats.totalGames;
      user.stats.gamesWon = stats.wins;
      
      // Update streak
      if (gameResult.result === 'win') {
        user.stats.currentStreak++;
        if (user.stats.currentStreak > user.stats.longestStreak) {
          user.stats.longestStreak = user.stats.currentStreak;
        }
      } else {
        user.stats.currentStreak = 0;
      }

      this.users.set(userId, user);
    }

    return stats;
  }

  /**
   * Get leaderboard
   * @param {string} type - Leaderboard type ('wins', 'streak', 'games')
   * @param {number} limit - Number of results to return
   * @returns {Array} Leaderboard data
   */
  getLeaderboard(type = 'wins', limit = 10) {
    const users = Array.from(this.users.values());
    
    let sortKey;
    switch (type) {
      case 'wins':
        sortKey = 'stats.gamesWon';
        break;
      case 'streak':
        sortKey = 'stats.longestStreak';
        break;
      case 'games':
        sortKey = 'stats.gamesPlayed';
        break;
      default:
        sortKey = 'stats.gamesWon';
    }

    return users
      .map(user => ({ ...user, password: undefined }))
      .sort((a, b) => {
        const aValue = this.getNestedValue(a, sortKey);
        const bValue = this.getNestedValue(b, sortKey);
        return bValue - aValue;
      })
      .slice(0, limit);
  }

  /**
   * Get nested object value by dot notation
   * @param {Object} obj - Object to search
   * @param {string} path - Dot notation path
   * @returns {*} Value at path
   */
  getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj) || 0;
  }

  /**
   * Get all achievements
   * @returns {Array} Array of achievements
   */
  getAllAchievements() {
    return Array.from(this.achievements.values());
  }

  /**
   * Award achievement to user
   * @param {string} userId - User ID
   * @param {string} achievementId - Achievement ID
   * @returns {boolean} Success status
   */
  awardAchievement(userId, achievementId) {
    const user = this.users.get(userId);
    const achievement = this.achievements.get(achievementId);
    
    if (!user || !achievement) return false;
    
    // Check if user already has this achievement
    if (user.achievements.includes(achievementId)) return false;
    
    user.achievements.push(achievementId);
    user.experience += achievement.points;
    
    // Level up logic
    const newLevel = Math.floor(user.experience / 100) + 1;
    if (newLevel > user.level) {
      user.level = newLevel;
    }
    
    this.users.set(userId, user);
    return true;
  }

  /**
   * Search users by name or email
   * @param {string} query - Search query
   * @param {number} limit - Number of results
   * @returns {Array} Search results
   */
  searchUsers(query, limit = 10) {
    const normalizedQuery = query.toLowerCase();
    const results = [];
    
    for (const user of this.users.values()) {
      if (
        user.name.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery)
      ) {
        results.push({ ...user, password: undefined });
        if (results.length >= limit) break;
      }
    }
    
    return results;
  }

  /**
   * Get database statistics
   * @returns {Object} Database stats
   */
  getDatabaseStats() {
    return {
      totalUsers: this.users.size,
      activeUsers: Array.from(this.users.values()).filter(u => u.isActive).length,
      totalGames: Array.from(this.gameStats.values()).reduce((sum, stats) => sum + stats.totalGames, 0),
      totalAchievements: this.achievements.size,
      averageLevel: Array.from(this.users.values()).reduce((sum, u) => sum + u.level, 0) / this.users.size
    };
  }
}

// Create and export singleton instance
export const mockDatabase = new MockDatabase();
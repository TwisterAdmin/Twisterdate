import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Play, Users, Trophy, Settings, LogOut, User, Calendar, Clock } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-twister-red/10 via-twister-purple/10 to-twister-blue/10">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rainbow-bg rounded-full flex items-center justify-center animate-pulse-slow">
                <span className="text-white font-bold">S</span>
              </div>
              <div>
                <h1 className="text-xl font-bold rainbow-text">Stuard.eu</h1>
                <p className="text-xs text-gray-500">Dashboard</p>
              </div>
            </Link>
            
            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-800">Welcome back!</p>
                <p className="text-xs text-gray-600">{user?.name}</p>
              </div>
              <Button
                variant="ghost"
                size="small"
                onClick={handleLogout}
                className="flex items-center"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card glass className="p-8 text-center">
            <div className="w-24 h-24 rainbow-bg rounded-full mx-auto mb-6 flex items-center justify-center animate-pulse-slow">
              <span className="text-white text-4xl">🎯</span>
            </div>
            <h1 className="text-4xl font-bold rainbow-text mb-4">
              Welcome, {user?.name}! 🎮
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              Ready to get twisted? Your Twister adventure awaits!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="large" className="inline-flex items-center">
                <Play className="w-5 h-5 mr-2" />
                Start New Game
              </Button>
              <Button variant="secondary" size="large" className="inline-flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Join Friends
              </Button>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card glass className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Card hover className="p-6 text-center bg-gradient-to-br from-twister-red/10 to-twister-purple/10">
                  <div className="text-4xl mb-4">🎮</div>
                  <h3 className="text-lg font-bold text-twister-red mb-2">Solo Practice</h3>
                  <p className="text-gray-600 text-sm mb-4">Practice your moves and improve your skills</p>
                  <Button variant="outline" size="small" className="w-full">
                    Start Practice
                  </Button>
                </Card>
                
                <Card hover className="p-6 text-center bg-gradient-to-br from-twister-purple/10 to-twister-blue/10">
                  <div className="text-4xl mb-4">👥</div>
                  <h3 className="text-lg font-bold text-twister-purple mb-2">Multiplayer</h3>
                  <p className="text-gray-600 text-sm mb-4">Challenge friends or join random matches</p>
                  <Button variant="outline" size="small" className="w-full">
                    Find Match
                  </Button>
                </Card>
                
                <Card hover className="p-6 text-center bg-gradient-to-br from-twister-blue/10 to-twister-green/10">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="text-lg font-bold text-twister-blue mb-2">Tournaments</h3>
                  <p className="text-gray-600 text-sm mb-4">Compete in daily tournaments</p>
                  <Button variant="outline" size="small" className="w-full">
                    View Tournaments
                  </Button>
                </Card>
                
                <Card hover className="p-6 text-center bg-gradient-to-br from-twister-green/10 to-twister-yellow/10">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-lg font-bold text-twister-green mb-2">Power-ups</h3>
                  <p className="text-gray-600 text-sm mb-4">Unlock and manage your power-ups</p>
                  <Button variant="outline" size="small" className="w-full">
                    Manage Power-ups
                  </Button>
                </Card>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card glass className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Welcome Achievement Unlocked!</p>
                    <p className="text-sm text-gray-600">You've successfully joined Twister Game</p>
                  </div>
                  <span className="text-xs text-gray-500">Just now</span>
                </div>
                
                <div className="text-center py-8 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No recent games yet</p>
                  <p className="text-sm">Start playing to see your activity here!</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Profile */}
            <Card glass className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Profile</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <User className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-800">{user?.name}</p>
                    <p className="text-sm text-gray-600">Player</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-800">{user?.email}</p>
                    <p className="text-sm text-gray-600">Email</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-800">{formatDate(user?.createdAt)}</p>
                    <p className="text-sm text-gray-600">Member since</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-800">{formatDate(user?.lastLogin)}</p>
                    <p className="text-sm text-gray-600">Last login</p>
                  </div>
                </div>
              </div>
              <Button variant="outline" size="small" className="w-full mt-4">
                <Settings className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </Card>

            {/* Stats */}
            <Card glass className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Your Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Games Played</span>
                  <span className="font-bold text-twister-red">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Wins</span>
                  <span className="font-bold text-twister-green">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Win Rate</span>
                  <span className="font-bold text-twister-blue">0%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rank</span>
                  <span className="font-bold text-twister-purple">Beginner</span>
                </div>
              </div>
            </Card>

            {/* Achievements */}
            <Card glass className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Achievements</h3>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white text-sm">🎯</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">Welcome!</p>
                    <p className="text-xs text-gray-600">Joined Twister Game</p>
                  </div>
                </div>
                
                <div className="text-center py-4 text-gray-500">
                  <Trophy className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">More achievements coming soon!</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="fixed top-20 left-10 text-twister-red animate-bounce opacity-30 pointer-events-none">
        <span className="text-2xl">🎯</span>
      </div>
      <div className="fixed bottom-20 right-10 text-twister-purple animate-pulse opacity-30 pointer-events-none">
        <span className="text-3xl">🎮</span>
      </div>
      <div className="fixed top-1/2 right-10 text-twister-blue animate-wiggle opacity-20 pointer-events-none">
        <span className="text-xl">✨</span>
      </div>
    </div>
  );
};

export default DashboardPage;
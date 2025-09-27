import React from 'react';
import { Heart, Video, Star, Users } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-white font-bold">S</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Stuard.eu
                </h1>
                <p className="text-xs text-gray-500">Live Video Dating</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#dating" className="text-gray-700 hover:text-pink-500 transition-colors font-medium">Dating</a>
              <a href="#twister" className="text-gray-700 hover:text-purple-500 transition-colors font-medium">Twister Play</a>
              <a href="#communities" className="text-gray-700 hover:text-blue-500 transition-colors font-medium">Communities</a>
              <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-105">
                Join Now
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center animate-pulse shadow-2xl">
                <span className="text-white font-bold text-4xl">S</span>
              </div>
              <div className="absolute -top-2 -right-2 text-2xl animate-bounce">💕</div>
              <div className="absolute -bottom-2 -left-2 text-xl animate-pulse">⭐</div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Live Video Dating
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Connect instantly with <span className="text-pink-500 font-semibold">live video</span> and 
            <span className="text-purple-500 font-semibold"> real-time audio</span>. 
            No fake photos, just authentic connections! 💕
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
            <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105 animate-pulse">
              🎥 Start Live Dating FREE
            </button>
            <button className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
              🎪 Explore Twister Play (18+)
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105 border border-white/20">
              <div className="text-4xl mb-4 animate-bounce">🎥</div>
              <h3 className="text-xl font-bold text-pink-600 mb-2">Live Video Swipe</h3>
              <p className="text-gray-600">Real-time video streams, no fake photos. See who you're matching with instantly!</p>
            </div>
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105 border border-white/20">
              <div className="text-4xl mb-4 animate-pulse">🎪</div>
              <h3 className="text-xl font-bold text-purple-600 mb-2">Twister Sessions</h3>
              <p className="text-gray-600">Interactive games, truth/dare, and thrilling adult experiences for verified users.</p>
            </div>
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 hover:shadow-xl transition-all transform hover:scale-105 border border-white/20">
              <div className="text-4xl mb-4 animate-bounce">🏘️</div>
              <h3 className="text-xl font-bold text-blue-600 mb-2">Communities</h3>
              <p className="text-gray-600">Join themed groups, support communities, and connect with like-minded people.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-6">
              Why Choose Stuard?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Experience dating like never before with our innovative platform! 🚀
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border border-white/20">
              <Video className="w-12 h-12 text-pink-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-pink-600 mb-2">Live Video</h3>
              <p className="text-gray-600 text-sm">Real-time video interactions</p>
            </div>
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border border-white/20">
              <Heart className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-purple-600 mb-2">Authentic</h3>
              <p className="text-gray-600 text-sm">No fake photos or profiles</p>
            </div>
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border border-white/20">
              <Star className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-blue-600 mb-2">Premium</h3>
              <p className="text-gray-600 text-sm">High-quality experiences</p>
            </div>
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border border-white/20">
              <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-green-600 mb-2">Community</h3>
              <p className="text-gray-600 text-sm">Connect with like-minded people</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center animate-pulse">
              <span className="text-3xl">🚀</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Connect?</h2>
            <p className="text-xl text-pink-200 max-w-2xl mx-auto mb-8">
              Join thousands of users already connecting through live video dating and supportive communities!
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
            <button className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-bold hover:shadow-2xl transition-all transform hover:scale-105">
              🎥 Start Free Dating Now
            </button>
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-2xl transition-all transform hover:scale-105">
              🎪 Explore Premium Features
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-white font-bold">S</span>
            </div>
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Stuard.eu</h3>
              <p className="text-gray-400 text-sm">Live Video Dating Platform</p>
            </div>
          </div>
          <p className="text-gray-400 mb-4">
            Connect authentically through live video dating and supportive communities.
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 Stuard.eu - Live Video Dating Platform. All rights reserved. 
            <span className="text-pink-400"> Made with 💕</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
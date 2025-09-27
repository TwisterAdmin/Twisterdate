import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Users, Trophy, Zap, Star, ArrowRight, Gamepad as Gamepad2 } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

/**
 * Landing Page Component
 * Main entry point showcasing the Twister game application
 * @returns {JSX.Element} Landing page component
 */
const LandingPage = () => {
  return (
    <div className="page-container">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-white/30 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto section-padding py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rainbow-bg rounded-full flex items-center justify-center animate-pulse-slow">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold rainbow-text">
                  Twister Game
                </h1>
                <p className="text-sm text-gray-600">Twist, Turn, Win!</p>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-gray-600 hover:text-twister-blue transition-colors">
                Features
              </a>
              <a href="#how-to-play" className="text-gray-600 hover:text-twister-blue transition-colors">
                How to Play
              </a>
              <a href="#tournaments" className="text-gray-600 hover:text-twister-blue transition-colors">
                Tournaments
              </a>
              <Link to="/login">
                <Button variant="outline" size="small">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="small">
                  Play Now
                </Button>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Link to="/signup">
                <Button size="small">
                  Play Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto section-padding text-center">
          {/* Floating Elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-twister-red/20 rounded-full animate-float" />
          <div className="absolute top-20 right-20 w-16 h-16 bg-twister-blue/20 rounded-full animate-bounce-slow" />
          <div className="absolute bottom-20 left-20 w-12 h-12 bg-twister-yellow/20 rounded-full animate-wiggle" />
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-twister-green/20 rounded-full animate-pulse-slow" />

          {/* Main Logo */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 rainbow-bg rounded-full mb-6 animate-pulse-slow shadow-2xl">
              <Gamepad2 className="w-16 h-16 text-white" />
            </div>
          </div>

          {/* Hero Content */}
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-shadow-lg">
            <span className="rainbow-text">Twister Game</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            The classic game of <span className="font-bold text-twister-red">Twister</span> reimagined for the digital age! 
            Challenge friends, join tournaments, and twist your way to victory in this colorful, 
            fun-filled multiplayer experience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/signup">
              <Button 
                size="large" 
                icon={Play} 
                className="text-xl px-12 py-4"
              >
                Start Playing Free
              </Button>
            </Link>
            <Link to="/login">
              <Button 
                variant="secondary" 
                size="large" 
                icon={ArrowRight}
                iconPosition="right"
                className="text-xl px-12 py-4"
              >
                Sign In
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-twister-red mb-1">10K+</div>
              <div className="text-sm text-gray-600">Active Players</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-twister-blue mb-1">50K+</div>
              <div className="text-sm text-gray-600">Games Played</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-twister-yellow mb-1">100+</div>
              <div className="text-sm text-gray-600">Tournaments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-twister-green mb-1">24/7</div>
              <div className="text-sm text-gray-600">Online Fun</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold rainbow-text mb-6">
              Game Features
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Experience Twister like never before with our exciting features and game modes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Multiplayer */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-twister-red to-twister-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Multiplayer Fun</h3>
              <p className="text-gray-600">
                Play with friends or challenge players from around the world in real-time multiplayer matches
              </p>
            </Card>

            {/* Tournaments */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-twister-blue to-twister-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Daily Tournaments</h3>
              <p className="text-gray-600">
                Compete in daily tournaments, climb the leaderboards, and win amazing prizes
              </p>
            </Card>

            {/* Power-ups */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-twister-yellow to-twister-green rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Power-ups</h3>
              <p className="text-gray-600">
                Use special power-ups to gain advantages, freeze opponents, or get extra moves
              </p>
            </Card>

            {/* Achievements */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-twister-green to-twister-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Achievements</h3>
              <p className="text-gray-600">
                Unlock badges, earn rewards, and show off your Twister mastery to friends
              </p>
            </Card>

            {/* Customization */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-twister-purple to-twister-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <Gamepad2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Customization</h3>
              <p className="text-gray-600">
                Personalize your game with custom themes, avatars, and mat designs
              </p>
            </Card>

            {/* Cross-Platform */}
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-twister-orange to-twister-red rounded-full flex items-center justify-center mx-auto mb-6">
                <Play className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Cross-Platform</h3>
              <p className="text-gray-600">
                Play seamlessly across all devices - mobile, tablet, and desktop
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Play Section */}
      <section id="how-to-play" className="py-20">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold rainbow-text mb-6">
              How to Play
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Simple rules, endless fun! Learn how to play Twister in just a few easy steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Join a Game',
                description: 'Create an account and join a multiplayer room or start a private game with friends',
                color: 'from-twister-red to-twister-blue'
              },
              {
                step: '2',
                title: 'Spin the Wheel',
                description: 'The digital spinner will tell you which body part to place on which colored circle',
                color: 'from-twister-blue to-twister-yellow'
              },
              {
                step: '3',
                title: 'Follow Commands',
                description: 'Place your hands and feet on the correct colored circles without falling down',
                color: 'from-twister-yellow to-twister-green'
              },
              {
                step: '4',
                title: 'Last One Standing',
                description: 'Keep your balance and be the last player standing to win the game!',
                color: 'from-twister-green to-twister-purple'
              }
            ].map((item, index) => (
              <Card key={index} hover className="text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-twister-red via-twister-blue to-twister-yellow">
        <div className="max-w-4xl mx-auto section-padding text-center text-white">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Twist?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of players in the most fun and colorful game experience online!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button 
                variant="secondary" 
                size="large" 
                icon={Play}
                className="text-xl px-12 py-4"
              >
                Start Playing Now
              </Button>
            </Link>
            <Link to="/login">
              <Button 
                variant="outline" 
                size="large"
                className="text-xl px-12 py-4 text-white border-white hover:bg-white hover:text-twister-blue"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rainbow-bg rounded-full flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-display font-bold">Twister Game</span>
              </div>
              <p className="text-gray-400 mb-4">
                The ultimate online Twister experience. Play with friends, join tournaments, 
                and twist your way to victory in this colorful multiplayer game.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-twister-red rounded-full animate-pulse-slow" />
                <div className="w-8 h-8 bg-twister-blue rounded-full animate-bounce-slow" />
                <div className="w-8 h-8 bg-twister-yellow rounded-full animate-wiggle" />
                <div className="w-8 h-8 bg-twister-green rounded-full animate-float" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
                <li><a href="#how-to-play" className="text-gray-400 hover:text-white transition-colors">How to Play</a></li>
                <li><a href="#tournaments" className="text-gray-400 hover:text-white transition-colors">Tournaments</a></li>
                <li><Link to="/login" className="text-gray-400 hover:text-white transition-colors">Sign In</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Twister Game. All rights reserved. Made with ❤️ for game lovers everywhere.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
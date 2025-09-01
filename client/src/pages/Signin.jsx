import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signin() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div>
      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-50 to-cyan-100 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 z-0">
          {/* Floating airplanes */}
          <div className="absolute top-20 left-10 animate-float animation-delay-1000">
            <svg className="w-12 h-12 text-blue-400 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </div>
          <div className="absolute top-40 right-20 animate-float animation-delay-2000">
            <svg className="w-8 h-8 text-blue-500 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </div>
          <div className="absolute bottom-32 left-24 animate-float animation-delay-3000">
            <svg className="w-10 h-10 text-cyan-400 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </div>
          
          {/* Floating circles */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            {/* Animated icon */}
            <div className="mb-6 animate-bounce">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg">
                <svg className="w-10 h-10 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">Ready to Fly?</h2>
            <p className="text-xl mb-10 text-gray-600 max-w-md mx-auto">
              Sign up now and get <span className="font-bold text-green-600">10% off</span> your first booking!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="relative group flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <span className="relative z-10 flex items-center">
                  Create Account
                  <svg 
                    className={`ml-2 h-5 w-5 transition-transform duration-300 ${isHovered ? 'transform translate-x-1' : ''}`} 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              <Link
                to="/about"
                className="px-8 py-4 border-2 border-blue-500 text-blue-600 font-semibold rounded-xl hover:bg-blue-500 hover:text-white transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
            
            {/* Additional benefits */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-700">
              <div className="bg-white bg-opacity-80 p-6 rounded-xl backdrop-filter backdrop-blur-sm border border-white border-opacity-60">
                <div className="text-blue-500 mb-3">
                  <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                    <path d="M2 2l7.586 7.586"></path>
                    <circle cx="11" cy="11" r="2"></circle>
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Easy Booking</h3>
                <p className="text-sm">Simple and intuitive flight booking process</p>
              </div>
              
              <div className="bg-white bg-opacity-80 p-6 rounded-xl backdrop-filter backdrop-blur-sm border border-white border-opacity-60">
                <div className="text-blue-500 mb-3">
                  <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 6v6l4 2"></path>
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Save Time</h3>
                <p className="text-sm">Quick search and instant confirmation</p>
              </div>
              
              <div className="bg-white bg-opacity-80 p-6 rounded-xl backdrop-filter backdrop-blur-sm border border-white border-opacity-60">
                <div className="text-blue-500 mb-3">
                  <svg className="w-8 h-8 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Personalized</h3>
                <p className="text-sm">Customized travel recommendations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Custom styles for animations */}
        <style jsx>{`
          @keyframes blob {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(20px, -20px) scale(1.1); }
            50% { transform: translate(0, 20px) scale(1); }
            75% { transform: translate(-20px, -20px) scale(0.9); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(5deg); }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
          .animation-delay-1000 {
            animation-delay: 1s;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          .animation-delay-3000 {
            animation-delay: 3s;
          }
          .animation-delay-4000 {
            animation-delay: 4s;
          }
        `}</style>
      </section>
    </div>
  );
}
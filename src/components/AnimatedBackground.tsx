
import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Space gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      
      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(150)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              opacity: Math.random() * 0.8 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Animated planets */}
      <div className="absolute inset-0">
        {/* Large blue planet */}
        <div 
          className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 opacity-20 animate-float"
          style={{
            top: '15%',
            left: '10%',
            animationDuration: '6s',
          }}
        />
        
        {/* Medium purple planet */}
        <div 
          className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 opacity-25 animate-float"
          style={{
            top: '60%',
            right: '15%',
            animationDuration: '8s',
            animationDelay: '1s',
          }}
        />
        
        {/* Small green planet */}
        <div 
          className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 opacity-30 animate-float"
          style={{
            top: '25%',
            right: '25%',
            animationDuration: '5s',
            animationDelay: '2s',
          }}
        />
        
        {/* Tiny orange planet */}
        <div 
          className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 opacity-35 animate-float"
          style={{
            bottom: '20%',
            left: '20%',
            animationDuration: '7s',
            animationDelay: '0.5s',
          }}
        />
        
        {/* Very small cyan planet */}
        <div 
          className="absolute w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 opacity-40 animate-float"
          style={{
            top: '40%',
            left: '50%',
            animationDuration: '4s',
            animationDelay: '1.5s',
          }}
        />
      </div>

      {/* Floating cosmic dust/particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Nebula-like gradient overlays */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-purple-500/10 to-transparent blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-blue-500/10 to-transparent blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-gradient-radial from-green-500/10 to-transparent blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      
      {/* Shooting stars */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <div
            key={`shooting-star-${i}`}
            className="absolute w-2 h-2 bg-white rounded-full opacity-0"
            style={{
              left: `${10 + i * 30}%`,
              top: `${20 + i * 20}%`,
              animation: `shooting-star 4s linear infinite`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedBackground;

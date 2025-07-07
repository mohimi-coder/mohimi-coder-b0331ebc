
import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Space gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      
      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(200)].map((_, i) => {
          const size = Math.random() * 3 + 1;
          const animationDelay = Math.random() * 3;
          const animationDuration = 2 + Math.random() * 2;
          const opacity = Math.random() * 0.8 + 0.3;
          
          return (
            <div
              key={`star-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: `hsl(${Math.random() * 60 + 200}, 70%, ${Math.random() * 30 + 70}%)`,
                opacity,
                animation: `pulse ${animationDuration}s ease-in-out infinite ${animationDelay}s`,
              }}
            />
          );
        })}
      </div>

      {/* Animated planets */}
      <div className="absolute inset-0">
        {/* Large blue planet */}
        <div 
          className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 opacity-20 shadow-2xl"
          style={{
            top: '15%',
            left: '10%',
            filter: 'blur(1px)',
            animation: 'float 6s ease-in-out infinite',
          }}
        />
        
        {/* Medium purple planet */}
        <div 
          className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 opacity-25 shadow-2xl"
          style={{
            top: '60%',
            right: '15%',
            filter: 'blur(1px)',
            animation: 'float 8s ease-in-out infinite 1s',
          }}
        />
        
        {/* Small green planet */}
        <div 
          className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 opacity-30 shadow-xl"
          style={{
            top: '25%',
            right: '25%',
            filter: 'blur(0.5px)',
            animation: 'float 5s ease-in-out infinite 2s',
          }}
        />
        
        {/* Tiny orange planet */}
        <div 
          className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 opacity-35 shadow-lg"
          style={{
            bottom: '20%',
            left: '20%',
            filter: 'blur(0.5px)',
            animation: 'float 7s ease-in-out infinite 0.5s',
          }}
        />
      </div>

      {/* Cosmic dust/particles */}
      <div className="absolute inset-0">
        {[...Array(80)].map((_, i) => {
          const size = Math.random() * 2 + 1;
          const animationDelay = Math.random() * 4;
          const animationDuration = 3 + Math.random() * 3;
          
          return (
            <div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                animation: `float ${animationDuration}s ease-in-out infinite ${animationDelay}s`,
              }}
            />
          );
        })}
      </div>

      {/* Nebula-like gradient overlays */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-purple-500/20 to-transparent blur-3xl animate-pulse" />
      <div 
        className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-blue-500/20 to-transparent blur-3xl animate-pulse" 
        style={{ animationDelay: '2s' }} 
      />
      <div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-gradient-radial from-green-500/15 to-transparent blur-3xl animate-pulse" 
        style={{ animationDelay: '4s' }} 
      />
      
      {/* Shooting stars */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={`shooting-star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 6px 2px rgba(255, 255, 255, 0.8)',
              animation: `shooting-star ${4 + Math.random() * 2}s linear infinite ${i * 1.5}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedBackground;

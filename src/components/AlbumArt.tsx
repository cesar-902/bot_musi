import React from 'react';

interface AlbumArtProps {
  src: string;
  alt: string;
  isPlaying: boolean;
  isExpanded: boolean;
}

export const AlbumArt: React.FC<AlbumArtProps> = ({ src, alt, isPlaying, isExpanded }) => {
  return (
    <div className={`relative mx-auto mb-8 transition-all duration-500 ${
      isExpanded ? 'w-32 h-32 -mt-16' : 'w-36 h-36 -mt-10'
    }`}>
      {/* Album Art Container */}
      <div className={`relative w-full h-full rounded-full overflow-hidden transition-all duration-500 ${
        isPlaying ? 'album-rotate shadow-2xl' : 'shadow-xl'
      } ${isExpanded ? 'shadow-lg' : 'shadow-2xl'}`}>
        
        {/* Glow Effect */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-transparent album-glow -z-10" />
        )}
        
        {/* White Border */}
        <div className="absolute inset-0 rounded-full border-4 border-white z-20" />
        
        {/* Center Dot */}
        <div className="absolute top-1/2 left-1/2 w-5 h-5 bg-album-shadow rounded-full transform -translate-x-1/2 -translate-y-1/2 z-30 shadow-inner border-2 border-white" />
        
        {/* Album Image */}
        <img 
          src={src} 
          alt={alt}
          className="w-full h-full object-cover"
        />
        
        {/* Buffering Overlay */}
        {isPlaying && (
          <div className="absolute inset-0 bg-white/20 rounded-full flex items-center justify-center transition-opacity duration-300">
            <div className="text-xs font-bold text-white/80 bg-black/30 px-2 py-1 rounded backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity">
              Playing...
            </div>
          </div>
        )}
      </div>
      
      {/* Reflection Effect */}
      <div className="absolute top-full left-0 right-0 h-8 bg-gradient-to-b from-white/10 to-transparent rounded-b-full transform scale-y-50 opacity-30" />
    </div>
  );
};
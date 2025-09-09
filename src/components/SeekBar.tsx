import React, { useState } from 'react';

interface SeekBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export const SeekBar: React.FC<SeekBarProps> = ({ currentTime, duration, onSeek }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [hoverTime, setHoverTime] = useState(0);
  const [hoverPosition, setHoverPosition] = useState(0);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const time = (percentage / 100) * duration;
    
    setHoverPosition(x);
    setHoverTime(time);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const time = (percentage / 100) * duration;
    onSeek(time);
  };

  const progress = (currentTime / duration) * 100;

  return (
    <div className="mt-4">
      {/* Time Display */}
      <div className="flex justify-between items-center mb-2">
        <span className={`text-xs font-medium transition-colors duration-300 ${
          isHovering ? 'text-time-active' : 'text-muted-foreground'
        } px-2 py-1 rounded-full ${isHovering ? 'bg-transparent' : 'bg-time-bg'}`}>
          {formatTime(currentTime)}
        </span>
        <span className={`text-xs font-medium transition-colors duration-300 ${
          isHovering ? 'text-time-active' : 'text-muted-foreground'
        } px-2 py-1 rounded-full ${isHovering ? 'bg-transparent' : 'bg-time-bg'}`}>
          {formatTime(duration)}
        </span>
      </div>

      {/* Seek Bar Container */}
      <div 
        className="relative h-1 bg-seek-bg rounded-full cursor-pointer group"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
      >
        {/* Hover Preview */}
        {isHovering && (
          <>
            {/* Hover Indicator */}
            <div 
              className="absolute top-0 h-full bg-muted-foreground/20 rounded-full transition-all duration-150"
              style={{ width: `${(hoverPosition / 300) * 100}%` }}
            />
            
            {/* Time Tooltip */}
            <div 
              className="absolute -top-8 bg-muted-foreground text-white text-xs px-2 py-1 rounded transform -translate-x-1/2 transition-all duration-150"
              style={{ left: `${hoverPosition}px` }}
            >
              {formatTime(hoverTime)}
            </div>
          </>
        )}
        
        {/* Progress Bar */}
        <div 
          className="absolute top-0 left-0 h-full bg-seek-progress rounded-full transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
        
        {/* Progress Handle */}
        <div 
          className={`absolute top-1/2 w-3 h-3 bg-seek-progress rounded-full transform -translate-y-1/2 transition-all duration-200 ${
            isHovering ? 'scale-125 shadow-lg' : 'scale-100'
          }`}
          style={{ left: `${progress}%`, marginLeft: '-6px' }}
        />
      </div>
    </div>
  );
};
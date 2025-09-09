import React from 'react';
import { Button } from '@/components/ui/button';
import { SkipBack, Play, Pause, SkipForward } from 'lucide-react';

interface PlayerControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  onPlayPause,
  onPrevious,
  onNext
}) => {
  return (
    <div className="flex items-center justify-center space-x-4">
      {/* Previous Button */}
      <Button
        variant="ghost"
        size="lg"
        onClick={onPrevious}
        className="w-14 h-14 rounded-xl bg-white hover:bg-control-hover border-2 border-border transition-all duration-200 hover:scale-105 shadow-lg"
      >
        <SkipBack className="h-6 w-6 text-muted-foreground" />
      </Button>

      {/* Play/Pause Button */}
      <Button
        variant="ghost"
        size="lg"
        onClick={onPlayPause}
        className="w-16 h-16 rounded-xl bg-white hover:bg-control-hover border-2 border-border transition-all duration-200 hover:scale-105 shadow-lg relative overflow-hidden"
      >
        {isPlaying ? (
          <Pause className="h-7 w-7 text-muted-foreground" />
        ) : (
          <Play className="h-7 w-7 text-muted-foreground ml-0.5" />
        )}
        
        {/* Pulse Effect for Playing */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-xl bg-primary/10 animate-pulse" />
        )}
      </Button>

      {/* Next Button */}
      <Button
        variant="ghost"
        size="lg"
        onClick={onNext}
        className="w-14 h-14 rounded-xl bg-white hover:bg-control-hover border-2 border-border transition-all duration-200 hover:scale-105 shadow-lg"
      >
        <SkipForward className="h-6 w-6 text-muted-foreground" />
      </Button>
    </div>
  );
};
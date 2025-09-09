import React, { useState, useRef, useEffect } from 'react';
import { AlbumArt } from './AlbumArt';
import { PlayerControls } from './PlayerControls';
import { SeekBar } from './SeekBar';
import { TrackInfo } from './TrackInfo';
import { PlaylistInput } from './PlaylistInput';
import albumArtImage from '@/assets/album-art.jpg';

interface Track {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  duration: number;
}

export const MusicPlayer = () => {
  const [currentTrack, setCurrentTrack] = useState<Track>({
    id: '1',
    title: 'Neon Dreams',
    artist: 'Electronic Waves',
    albumArt: albumArtImage,
    duration: 210
  });
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [playlist, setPlaylist] = useState<Track[]>([
    {
      id: '1',
      title: 'Neon Dreams',
      artist: 'Electronic Waves',
      albumArt: albumArtImage,
      duration: 210
    },
    {
      id: '2',
      title: 'Sunset Vibes',
      artist: 'Chillwave Collective',
      albumArt: albumArtImage,
      duration: 185
    },
    {
      id: '3',
      title: 'Digital Flow',
      artist: 'Synthwave Studio',
      albumArt: albumArtImage,
      duration: 195
    }
  ]);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying && currentTime < currentTrack.duration) {
        setCurrentTime(prev => prev + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentTime, currentTrack.duration]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    setIsExpanded(true);
  };

  const handlePrevious = () => {
    const currentIndex = playlist.findIndex(track => track.id === currentTrack.id);
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : playlist.length - 1;
    setCurrentTrack(playlist[previousIndex]);
    setCurrentTime(0);
  };

  const handleNext = () => {
    const currentIndex = playlist.findIndex(track => track.id === currentTrack.id);
    const nextIndex = currentIndex < playlist.length - 1 ? currentIndex + 1 : 0;
    setCurrentTrack(playlist[nextIndex]);
    setCurrentTime(0);
  };

  const handleSeek = (newTime: number) => {
    setCurrentTime(newTime);
  };

  const handlePlaylistLoad = (url: string) => {
    // Mock playlist loading - in real app this would call backend
    console.log('Loading playlist:', url);
    // For demo, just reset to current playlist
    setCurrentTime(0);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Background Blur Effect */}
      <div 
        className="fixed inset-0 bg-cover bg-center blur-2xl scale-110 opacity-30"
        style={{ backgroundImage: `url(${currentTrack.albumArt})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80" />
      
      <PlaylistInput onLoadPlaylist={handlePlaylistLoad} />
      
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Player Container */}
          <div className="relative bg-player-background rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:shadow-3xl">
            {/* Track Info Panel */}
            <div className={`bg-player-track-bg px-6 py-4 transition-all duration-300 ${
              isExpanded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
            }`}>
              <TrackInfo 
                track={currentTrack}
                currentTime={currentTime}
                isExpanded={isExpanded}
              />
              <SeekBar 
                currentTime={currentTime}
                duration={currentTrack.duration}
                onSeek={handleSeek}
              />
            </div>
            
            {/* Main Player Content */}
            <div className="p-6 pb-8">
              <AlbumArt 
                src={currentTrack.albumArt}
                alt={currentTrack.title}
                isPlaying={isPlaying}
                isExpanded={isExpanded}
              />
              
              <PlayerControls 
                isPlaying={isPlaying}
                onPlayPause={handlePlayPause}
                onPrevious={handlePrevious}
                onNext={handleNext}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hidden audio element for future implementation */}
      <audio ref={audioRef} />
    </div>
  );
};
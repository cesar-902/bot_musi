import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface PlaylistInputProps {
  onLoadPlaylist: (url: string) => void;
}

export const PlaylistInput: React.FC<PlaylistInputProps> = ({ onLoadPlaylist }) => {
  const [playlistUrl, setPlaylistUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playlistUrl.trim()) {
      onLoadPlaylist(playlistUrl.trim());
      setPlaylistUrl('');
    }
  };

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-20">
      <form onSubmit={handleSubmit} className="flex items-center space-x-3 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-white/20">
        <Input
          type="text"
          placeholder="Enter YouTube Playlist URL"
          value={playlistUrl}
          onChange={(e) => setPlaylistUrl(e.target.value)}
          className="w-80 bg-transparent border-none shadow-none focus:ring-0 text-sm placeholder:text-muted-foreground/70"
        />
        <Button 
          type="submit"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
        >
          Load Playlist
        </Button>
      </form>
    </div>
  );
};
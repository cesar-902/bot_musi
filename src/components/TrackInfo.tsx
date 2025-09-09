interface Track {
  title: string;
  artist: string;
}

interface TrackInfoProps {
  track: Track;
  currentTime: number;
  isExpanded: boolean;
}

export const TrackInfo: React.FC<TrackInfoProps> = ({ track, isExpanded }) => {
  return (
    <div className={`transition-all duration-500 ${
      isExpanded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4'
    }`}>
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-card-foreground mb-1 truncate">
          {track.artist}
        </h3>
        <p className="text-sm text-muted-foreground truncate">
          {track.title}
        </p>
      </div>
    </div>
  );
};
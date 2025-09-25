import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Calendar, MapPin } from "lucide-react";

interface VideoData {
  id: string;
  title: string;
  couple: string;
  date: string;
  venue: string;
  vimeoId: string;
  thumbnail: string;
  duration: string;
}

interface CinemaSectionProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function CinemaSection({ 
  title = "Wedding Cinemas",
  subtitle = "Timeless stories captured in motion",
  className = "" 
}: CinemaSectionProps) {
  // todo: remove mock functionality - replace with real cinema data
  const cinemaVideos: VideoData[] = [
    {
      id: "1",
      title: "A Love Beyond Words",
      couple: "Aarthi & Punith",
      date: "March 15, 2024",
      venue: "Bangalore Palace Grounds",
      vimeoId: "sample-video-1",
      thumbnail: "https://via.placeholder.com/600x340/f0f0f0/666?text=Wedding+Cinema+1",
      duration: "4:32"
    },
    {
      id: "2", 
      title: "Sacred Bonds",
      couple: "Prabhanjan & Maanasa",
      date: "February 20, 2024",
      venue: "Mysore Palace",
      vimeoId: "sample-video-2",
      thumbnail: "https://via.placeholder.com/600x340/f0f0f0/666?text=Wedding+Cinema+2",
      duration: "5:18"
    },
    {
      id: "3",
      title: "Eternal Promise",
      couple: "Vinayaka & Vyshnavi", 
      date: "January 12, 2024",
      venue: "Coorg Resorts",
      vimeoId: "sample-video-3",
      thumbnail: "https://via.placeholder.com/600x340/f0f0f0/666?text=Wedding+Cinema+3",
      duration: "6:05"
    }
  ];

  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const handlePlayVideo = (videoId: string, vimeoId: string) => {
    setPlayingVideo(videoId);
    console.log('Playing video:', vimeoId);
    // todo: remove mock functionality - integrate with Vimeo player
  };

  return (
    <section className={`py-24 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4" data-testid="text-cinema-title">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-cinema-subtitle">
            {subtitle}
          </p>
        </div>

        {/* Featured Video */}
        {cinemaVideos.length > 0 && (
          <div className="mb-16">
            <Card className="overflow-hidden">
              <div className="relative aspect-video bg-muted">
                {playingVideo === cinemaVideos[0].id ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="text-6xl mb-4">▶️</div>
                      <p className="text-lg text-muted-foreground">
                        Playing: {cinemaVideos[0].title}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Vimeo ID: {cinemaVideos[0].vimeoId}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPlayingVideo(null)}
                        className="mt-4"
                        data-testid="button-stop-video"
                      >
                        Stop Video
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <img
                      src={cinemaVideos[0].thumbnail}
                      alt={cinemaVideos[0].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <Button
                        size="lg"
                        onClick={() => handlePlayVideo(cinemaVideos[0].id, cinemaVideos[0].vimeoId)}
                        className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30"
                        data-testid="button-play-featured"
                      >
                        <Play className="h-6 w-6 mr-2" />
                        Play Cinema
                      </Button>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded text-sm">
                      {cinemaVideos[0].duration}
                    </div>
                  </>
                )}
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-light mb-2" data-testid="text-featured-title">
                  {cinemaVideos[0].title}
                </h3>
                <p className="text-lg text-muted-foreground mb-4" data-testid="text-featured-couple">
                  {cinemaVideos[0].couple}
                </p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span data-testid="text-featured-date">{cinemaVideos[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span data-testid="text-featured-venue">{cinemaVideos[0].venue}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Other Videos Grid */}
        {cinemaVideos.length > 1 && (
          <div>
            <h3 className="text-2xl font-light mb-8 text-center" data-testid="text-more-cinemas">
              More Wedding Cinemas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {cinemaVideos.slice(1).map((video, index) => (
                <Card key={video.id} className="group hover-elevate">
                  <div className="relative aspect-video bg-muted overflow-hidden">
                    {playingVideo === video.id ? (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <div className="text-4xl mb-4">▶️</div>
                          <p className="text-muted-foreground">
                            Playing: {video.title}
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPlayingVideo(null)}
                            className="mt-4"
                            data-testid={`button-stop-video-${index + 1}`}
                          >
                            Stop
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <Button
                            onClick={() => handlePlayVideo(video.id, video.vimeoId)}
                            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30"
                            data-testid={`button-play-video-${index + 1}`}
                          >
                            <Play className="h-5 w-5 mr-2" />
                            Play
                          </Button>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                          {video.duration}
                        </div>
                      </>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h4 className="text-lg font-medium mb-1" data-testid={`text-video-title-${index + 1}`}>
                      {video.title}
                    </h4>
                    <p className="text-muted-foreground mb-3" data-testid={`text-video-couple-${index + 1}`}>
                      {video.couple}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span data-testid={`text-video-date-${index + 1}`}>{video.date}</span>
                      <span data-testid={`text-video-venue-${index + 1}`}>{video.venue}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
import { Play } from "lucide-react";
import { useState } from "react";

const VideoDemo = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="section-padding" id="demo">
      <div className="container-narrow text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          See it in action
        </p>
        <h2 className="heading-lg mb-4">
          Watch AntAtlas map a real system
        </h2>
        <p className="body-md text-muted-foreground max-w-2xl mx-auto mb-12">
          A 3-minute walkthrough: connecting repos, exploring the living map, and tracing a feature end-to-end.
        </p>

        <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden border border-border shadow-2xl shadow-accent/5 aspect-video bg-secondary/50">
          {playing ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
              title="AntAtlas Demo"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4 group cursor-pointer bg-card/80 backdrop-blur-sm transition-colors hover:bg-card/60"
              aria-label="Play demo video"
            >
              <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/30 group-hover:scale-110 transition-transform">
                <Play className="h-8 w-8 text-accent-foreground ml-1" />
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                Watch the demo · 3 min
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default VideoDemo;

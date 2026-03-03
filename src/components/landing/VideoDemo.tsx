import { useState } from "react";
import { Play } from "lucide-react";

const VideoDemo = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="demo" className="section-padding">
      <div className="container-wide">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="label-tag mb-4">See it in action</p>
          <h2 className="heading-lg mb-4">
            Watch how AntAtlas maps your system in&nbsp;minutes
          </h2>
          <p className="body-md text-muted-foreground">
            From repo connect to a living architecture map — see the full
            workflow in under 3&nbsp;minutes.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="rounded-xl overflow-hidden border border-border shadow-2xl shadow-accent/5 aspect-video bg-secondary">
            {playing ? (
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
                title="AntAtlas Demo"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            ) : (
              <button
                onClick={() => setPlaying(true)}
                className="group w-full h-full flex flex-col items-center justify-center gap-4 transition-colors hover:bg-secondary/80"
                aria-label="Play demo video"
              >
                <div className="w-20 h-20 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-accent ml-1" />
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  Play demo · 2:47
                </span>
              </button>
            )}
          </div>
          {/* Glow */}
          <div className="absolute -inset-4 -z-10 bg-accent/5 blur-3xl rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default VideoDemo;

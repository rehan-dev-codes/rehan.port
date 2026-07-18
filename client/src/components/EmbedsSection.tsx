import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Play, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface Embed {
  id: number;
  title: string;
  type: 'video' | 'iframe' | 'audio' | 'custom';
  url?: string;
}

export default function EmbedsSection() {
  const ref = useScrollAnimation();
  const [embeds, setEmbeds] = useState<Embed[]>([
    {
      id: 1,
      title: 'YouTube Video',
      type: 'video',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      id: 2,
      title: 'Spotify Playlist',
      type: 'iframe',
      url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M',
    },
    {
      id: 3,
      title: 'Figma Design',
      type: 'iframe',
      url: 'https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/file/xxx',
    },
    {
      id: 4,
      title: 'Custom Embed',
      type: 'custom',
    },
  ]);

  const addEmbed = () => {
    const newEmbed: Embed = {
      id: embeds.length + 1,
      title: `Embed ${embeds.length + 1}`,
      type: 'custom',
    };
    setEmbeds([...embeds, newEmbed]);
  };

  const deleteEmbed = (id: number) => {
    setEmbeds(embeds.filter(e => e.id !== id));
  };

  return (
    <section id="embeds" className="relative py-20 md:py-32">
      <div className="container">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Media & Embeds</h2>
          <p className="text-lg text-slate-400 dark:text-slate-500 max-w-2xl mx-auto">
            Showcase your videos, music, designs, and other embedded content in an elegant gallery.
          </p>
        </div>

        {/* Embeds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {embeds.map((embed, index) => (
            <div
              key={embed.id}
              className="opacity-0 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="glass-dark dark:glass p-6 rounded-xl overflow-hidden group hover:border-cyan-400/50 transition-all duration-300">
                {/* Embed Container */}
                <div className="relative w-full bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-900 dark:to-slate-950 rounded-lg overflow-hidden mb-4 aspect-video flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan-400/20 transition-all duration-300">
                  {embed.url ? (
                    <iframe
                      src={embed.url}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="text-center space-y-4">
                      <Play className="w-16 h-16 text-cyan-400/50 mx-auto" />
                      <p className="text-slate-400 dark:text-slate-500 font-medium">
                        Embed placeholder
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-600">
                        Add your embed URL to display content
                      </p>
                    </div>
                  )}
                </div>

                {/* Embed Info */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="font-sora font-bold text-lg group-hover:text-cyan-400 transition-colors">
                        {embed.title}
                      </h3>
                      <p className="text-xs text-slate-400 dark:text-slate-500 capitalize mt-1">
                        {embed.type} • ID: {embed.id}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteEmbed(embed.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-all duration-300"
                      title="Delete embed"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* URL Display */}
                  {embed.url && (
                    <div className="p-2 bg-slate-700/20 dark:bg-slate-800/20 rounded-lg border border-slate-600/20 dark:border-slate-700/20">
                      <p className="text-xs text-slate-400 dark:text-slate-500 break-all font-mono">
                        {embed.url.substring(0, 60)}...
                      </p>
                    </div>
                  )}

                  {/* Type Badge */}
                  <div className="flex gap-2">
                    <span className="px-3 py-1 text-xs font-medium bg-cyan-400/10 text-cyan-400 rounded-full border border-cyan-400/20">
                      {embed.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Embed Button */}
        <div className="flex justify-center">
          <button
            onClick={addEmbed}
            className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-400/30"
          >
            + Add New Embed
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-16 glass-dark dark:glass p-6 rounded-xl border-l-4 border-cyan-400">
          <h4 className="font-sora font-bold text-lg mb-2">Supported Embed Types</h4>
          <p className="text-slate-400 dark:text-slate-500 text-sm mb-4">
            You can embed content from YouTube, Spotify, Figma, Codepen, and many other platforms. Simply paste the embed URL or iframe code.
          </p>
          <ul className="space-y-2 text-sm text-slate-400 dark:text-slate-500">
            <li>✓ YouTube videos</li>
            <li>✓ Spotify playlists & tracks</li>
            <li>✓ Figma designs</li>
            <li>✓ Codepen projects</li>
            <li>✓ Custom iframes</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

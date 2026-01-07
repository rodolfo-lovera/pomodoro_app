
import React, { useState } from 'react';
import { YouTubeVideo } from '../types';
import { SearchIcon } from './Icons';

interface YouTubeMusicPlayerProps {
  onSearch: (query: string) => void;
  onVideoSelect: (videoId: string) => void;
  searchResults: YouTubeVideo[];
  isLoading: boolean;
}

const PRESETS = [
    { label: 'Lo-fi', query: 'lofi hip hop radio - beats to relax/study to' },
    { label: 'Clássica', query: 'classical music for studying' },
    { label: 'Instrumental', query: 'instrumental music for focus' },
    { label: 'Frequências', query: 'binaural beats for focus' }
];

const YouTubeMusicPlayer: React.FC<YouTubeMusicPlayerProps> = ({ onSearch, onVideoSelect, searchResults, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handlePresetClick = (presetQuery: string) => {
    setQuery(presetQuery);
    onSearch(presetQuery);
  }

  return (
    <div className="mt-8 w-full max-w-md bg-slate-800/50 backdrop-blur-sm p-4 rounded-2xl shadow-2xl">
      <h3 className="text-lg font-bold text-white mb-3 text-center">Música para Foco</h3>
      <form onSubmit={handleSearch} className="flex items-center space-x-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar no YouTube..."
          className="w-full bg-slate-700 border-2 border-transparent text-white rounded-lg p-2 focus:outline-none focus:ring-2 ring-indigo-500 transition-shadow"
        />
        <button type="submit" className="p-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-colors">
          <SearchIcon className="w-5 h-5" />
        </button>
      </form>

      <div className="flex flex-wrap justify-center gap-2 mt-3">
        {PRESETS.map(preset => (
            <button key={preset.label} onClick={() => handlePresetClick(preset.query)} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm rounded-full transition-colors">
                {preset.label}
            </button>
        ))}
      </div>
      
      <div className="mt-4 max-h-60 overflow-y-auto pr-2">
        {isLoading && <p className="text-center text-slate-400">Buscando...</p>}
        <div className="space-y-2">
            {searchResults.map((video) => (
                <div 
                    key={video.id.videoId} 
                    onClick={() => onVideoSelect(video.id.videoId)}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-700 cursor-pointer transition-colors"
                >
                    <img src={video.snippet.thumbnails.default.url} alt={video.snippet.title} className="w-16 h-12 object-cover rounded" />
                    <p className="text-sm text-white flex-1">{video.snippet.title}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default YouTubeMusicPlayer;

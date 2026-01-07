
import { YouTubeVideo } from './types';

// Mock data to simulate YouTube API response
const mockVideos: { [key: string]: YouTubeVideo[] } = {
  'lofi hip hop radio - beats to relax/study to': [
    { id: { videoId: 'jfKfPfyJRdk' }, snippet: { title: 'lofi hip hop radio - beats to relax/study to', thumbnails: { default: { url: 'https://i.ytimg.com/vi/jfKfPfyJRdk/default_live.jpg' } } } },
    { id: { videoId: 'rUxyKA_-grg' }, snippet: { title: 'lofi hip hop radio - beats to sleep/chill to', thumbnails: { default: { url: 'https://i.ytimg.com/vi/rUxyKA_-grg/default.jpg' } } } },
  ],
  'classical music for studying': [
    { id: { videoId: 'mIYzp5rcTvU' }, snippet: { title: 'Mozart - Classical Music for Studying, Concentration, Relaxation', thumbnails: { default: { url: 'https://i.ytimg.com/vi/mIYzp5rcTvU/default.jpg' } } } },
    { id: { videoId: '66-00s_3-mc' }, snippet: { title: 'The Best of Classical Music 🎻 Mozart, Beethoven, Bach, Chopin, Vivaldi', thumbnails: { default: { url: 'https://i.ytimg.com/vi/66-00s_3-mc/default.jpg' } } } },
  ],
  'instrumental music for focus': [
      { id: { videoId: 'X-iSQ-p2x0I' }, snippet: { title: 'Focus Music for Work and Studying, Background Music for Concentration', thumbnails: { default: { url: 'https://i.ytimg.com/vi/X-iSQ-p2x0I/default.jpg' } } } },
      { id: { videoId: '1-8o_moYhM8' }, snippet: { title: '3-Hour Study with Me / Calm Piano Music / Real-time', thumbnails: { default: { url: 'https://i.ytimg.com/vi/1-8o_moYhM8/default.jpg' } } } },
  ],
  'binaural beats for focus': [
    { id: { videoId: 'Z-14-k98M4g' }, snippet: { title: '40Hz Binaural Beats | Focus, Concentration, Memory | ADHD Relief', thumbnails: { default: { url: 'https://i.ytimg.com/vi/Z-14-k98M4g/default.jpg' } } } },
    { id: { videoId: 'WPXk1a3kQ6k' }, snippet: { title: 'Deep Focus Music To Improve Concentration - 12 Hours of Ambient Study Music', thumbnails: { default: { url: 'https://i.ytimg.com/vi/WPXk1a3kQ6k/default.jpg' } } } },
  ],
  'default': [
    { id: { videoId: 'jfKfPfyJRdk' }, snippet: { title: 'lofi hip hop radio - beats to relax/study to', thumbnails: { default: { url: 'https://i.ytimg.com/vi/jfKfPfyJRdk/default_live.jpg' } } } },
  ]
};

/**
 * Mocks a call to the YouTube Search API.
 * In a real-world application, this would be a fetch call to your backend,
 * which would then call the YouTube API with a secure API key.
 */
export const searchYouTube = (query: string): Promise<YouTubeVideo[]> => {
  console.log(`Searching for: "${query}"`);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = mockVideos[query.toLowerCase()] || mockVideos['default'];
      resolve(results);
    }, 500 + Math.random() * 500); // Simulate network latency
  });
};

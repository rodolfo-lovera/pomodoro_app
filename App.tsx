
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TimerMode, Settings, YouTubeVideo } from './types';
import { DEFAULT_SETTINGS } from './constants';
import TimerDisplay from './components/TimerDisplay';
import SettingsModal from './components/SettingsModal';
import YouTubeMusicPlayer from './components/YouTubeMusicPlayer';
import { SettingsIcon, ResetIcon } from './components/Icons';
import { searchYouTube } from './youtubeApi';

function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [mode, setMode] = useState<TimerMode>(TimerMode.FOCUS);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(settings.focus * 60);
  const [pomodorosCompleted, setPomodorosCompleted] = useState<number>(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  
  // YouTube Player State
  const [youtubeSearchResults, setYoutubeSearchResults] = useState<YouTubeVideo[]>([]);
  const [currentYouTubeVideoId, setCurrentYouTubeVideoId] = useState<string | null>(null);
  const [isYouTubeLoading, setIsYouTubeLoading] = useState<boolean>(false);
  const [showYouTubePlayer, setShowYouTubePlayer] = useState<boolean>(false);


  const notificationAudioRef = useRef<HTMLAudioElement>(null);

  const switchMode = useCallback((newMode: TimerMode) => {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    }
    setIsActive(false);
    setMode(newMode);
    let newTimeLeft = 0;
    switch (newMode) {
      case TimerMode.FOCUS:
        newTimeLeft = settings.focus * 60;
        break;
      case TimerMode.SHORT_BREAK:
        newTimeLeft = settings.shortBreak * 60;
        break;
      case TimerMode.LONG_BREAK:
        newTimeLeft = settings.longBreak * 60;
        break;
    }
    setTimeLeft(newTimeLeft);
  }, [settings]);


  useEffect(() => {
    if (timeLeft === 0) {
      if (notificationAudioRef.current) {
        notificationAudioRef.current.play();
      }

      if (mode === TimerMode.FOCUS) {
        const newCompleted = pomodorosCompleted + 1;
        setPomodorosCompleted(newCompleted);
        if (newCompleted % 4 === 0) {
          switchMode(TimerMode.LONG_BREAK);
        } else {
          switchMode(TimerMode.SHORT_BREAK);
        }
      } else {
        switchMode(TimerMode.FOCUS);
      }
    }

    document.title = `${Math.floor(timeLeft / 60)
      .toString()
      .padStart(2, '0')}:${(timeLeft % 60).toString().padStart(2, '0')} | Pomodoro`;
  }, [timeLeft, mode, pomodorosCompleted, switchMode]);


  useEffect(() => {
    let interval: number | null = null;
    if (isActive) {
      interval = window.setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    }
    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, [isActive]);

  useEffect(() => {
    let newTimeLeft = 0;
    switch (mode) {
      case TimerMode.FOCUS:
        newTimeLeft = settings.focus * 60;
        break;
      case TimerMode.SHORT_BREAK:
        newTimeLeft = settings.shortBreak * 60;
        break;
      case TimerMode.LONG_BREAK:
        newTimeLeft = settings.longBreak * 60;
        break;
    }
     if (!isActive) {
      setTimeLeft(newTimeLeft);
    }
  }, [settings, mode, isActive]);
  
  const handleTogglePlay = () => {
    if (!isActive && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch((err) => {
            console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        });
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    switchMode(mode);
  };

  const handleSettingsSave = (newSettings: Settings) => {
    setSettings(newSettings);
    setIsSettingsOpen(false);
  };

  const handleYouTubeSearch = async (query: string) => {
    setIsYouTubeLoading(true);
    setYoutubeSearchResults([]);
    try {
      const results = await searchYouTube(query);
      setYoutubeSearchResults(results);
    } catch (error) {
      console.error("Failed to search YouTube", error);
    } finally {
      setIsYouTubeLoading(false);
    }
  };

  const handleVideoSelect = (videoId: string) => {
    setCurrentYouTubeVideoId(videoId);
    setShowYouTubePlayer(true);
  };


  const getThemeColor = () => {
    switch (mode) {
      case TimerMode.FOCUS:
        return 'bg-red-500';
      case TimerMode.SHORT_BREAK:
        return 'bg-cyan-500';
      case TimerMode.LONG_BREAK:
        return 'bg-indigo-500';
    }
  };

  const getThemeTextColor = () => {
    switch (mode) {
      case TimerMode.FOCUS:
        return 'text-red-400';
      case TimerMode.SHORT_BREAK:
        return 'text-cyan-400';
      case TimerMode.LONG_BREAK:
        return 'text-indigo-400';
    }
  };
  
  const getThemeRingColor = () => {
    switch (mode) {
      case TimerMode.FOCUS:
        return 'ring-red-500';
      case TimerMode.SHORT_BREAK:
        return 'ring-cyan-500';
      case TimerMode.LONG_BREAK:
        return 'ring-indigo-500';
    }
  };

  const getBaseTime = () => {
    switch (mode) {
        case TimerMode.FOCUS: return settings.focus * 60;
        case TimerMode.SHORT_BREAK: return settings.shortBreak * 60;
        case TimerMode.LONG_BREAK: return settings.longBreak * 60;
    }
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 transition-colors duration-500 ${
        mode === TimerMode.FOCUS ? 'bg-slate-900' :
        mode === TimerMode.SHORT_BREAK ? 'bg-slate-800' :
        'bg-slate-800'
      }`}>
      <main className="w-full max-w-md mx-auto flex flex-col items-center">
        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-2xl w-full">
          <div className="flex justify-center space-x-2 mb-8">
            <button onClick={() => switchMode(TimerMode.FOCUS)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${mode === TimerMode.FOCUS ? `${getThemeColor()} text-white shadow-lg` : 'text-slate-400 hover:bg-slate-700'}`}>Foco</button>
            <button onClick={() => switchMode(TimerMode.SHORT_BREAK)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${mode === TimerMode.SHORT_BREAK ? `${getThemeColor()} text-white shadow-lg` : 'text-slate-400 hover:bg-slate-700'}`}>Pausa Curta</button>
            <button onClick={() => switchMode(TimerMode.LONG_BREAK)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${mode === TimerMode.LONG_BREAK ? `${getThemeColor()} text-white shadow-lg` : 'text-slate-400 hover:bg-slate-700'}`}>Pausa Longa</button>
          </div>
          
          <TimerDisplay timeLeft={timeLeft} baseTime={getBaseTime()} mode={mode} />

          <div className="flex items-center justify-center space-x-4 mt-8">
            <button onClick={handleReset} className="p-4 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors duration-300 text-slate-300">
              <ResetIcon className="w-6 h-6" />
            </button>
            <button 
              onClick={handleTogglePlay} 
              className={`w-36 h-16 text-2xl font-bold uppercase tracking-wider rounded-full text-white transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 ${getThemeColor()}`}
            >
              {isActive ? 'Pausar' : 'Iniciar'}
            </button>
            <button onClick={() => setIsSettingsOpen(true)} className="p-4 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors duration-300 text-slate-300">
              <SettingsIcon className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="mt-4 text-center text-slate-400">
          Sessões de Foco completas: <span className={`font-bold ${getThemeTextColor()}`}>{pomodorosCompleted}</span>
        </div>
        
        <YouTubeMusicPlayer 
          onSearch={handleYouTubeSearch}
          onVideoSelect={handleVideoSelect}
          searchResults={youtubeSearchResults}
          isLoading={isYouTubeLoading}
        />

        {showYouTubePlayer && currentYouTubeVideoId && (
          <div className="mt-8 w-full max-w-md">
            <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden shadow-2xl">
              <iframe
                  src={`https://www.youtube.com/embed/${currentYouTubeVideoId}?autoplay=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
              ></iframe>
            </div>
          </div>
        )}

      </main>
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        onSave={handleSettingsSave}
        ringColor={getThemeRingColor()}
      />
      <audio ref={notificationAudioRef} src="https://www.soundjay.com/buttons/sounds/button-16.mp3" />
    </div>
  );
}

export default App;

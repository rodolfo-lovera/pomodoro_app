
import React, { useState, useEffect } from 'react';
import { Settings } from '../types';
import { CloseIcon } from './Icons';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onSave: (newSettings: Settings) => void;
  ringColor: string;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, onSave, ringColor }) => {
  const [localSettings, setLocalSettings] = useState<Settings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(localSettings);
  };
  
  const handleInputChange = (field: keyof Settings, value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue > 0) {
      setLocalSettings(prev => ({ ...prev, [field]: numValue }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 rounded-2xl p-8 w-full max-w-sm shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Configurações</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="focus" className="block text-sm font-medium text-slate-300 mb-1">Foco (minutos)</label>
            <input 
              type="number" 
              id="focus"
              min="1"
              value={localSettings.focus} 
              onChange={(e) => handleInputChange('focus', e.target.value)}
              className={`w-full bg-slate-700 border-2 border-transparent text-white rounded-lg p-2 focus:outline-none focus:ring-2 ${ringColor} transition-shadow`}
            />
          </div>
          <div>
            <label htmlFor="shortBreak" className="block text-sm font-medium text-slate-300 mb-1">Pausa Curta (minutos)</label>
            <input 
              type="number" 
              id="shortBreak"
              min="1"
              value={localSettings.shortBreak} 
              onChange={(e) => handleInputChange('shortBreak', e.target.value)}
              className={`w-full bg-slate-700 border-2 border-transparent text-white rounded-lg p-2 focus:outline-none focus:ring-2 ${ringColor} transition-shadow`}
            />
          </div>
          <div>
            <label htmlFor="longBreak" className="block text-sm font-medium text-slate-300 mb-1">Pausa Longa (minutos)</label>
            <input 
              type="number" 
              id="longBreak"
              min="1"
              value={localSettings.longBreak} 
              onChange={(e) => handleInputChange('longBreak', e.target.value)}
              className={`w-full bg-slate-700 border-2 border-transparent text-white rounded-lg p-2 focus:outline-none focus:ring-2 ${ringColor} transition-shadow`}
            />
          </div>
        </div>

        <button 
          onClick={handleSave} 
          className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 shadow-lg">
          Salvar
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;

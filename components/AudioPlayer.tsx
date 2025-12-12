import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  text: string;
  language?: 'en' | 'vi';
  autoPlay?: boolean;
  showButton?: boolean;
  speed?: number;
  className?: string;
  exerciseId?: string; // For pre-generated audio files
}

/**
 * AudioPlayer Component
 * Tries to use pre-generated audio files first, falls back to Web Speech API
 * Supports English and Vietnamese
 */
const AudioPlayer: React.FC<AudioPlayerProps> = ({
  text,
  language = 'en',
  autoPlay = false,
  showButton = true,
  speed = 1.0,
  className = '',
  exerciseId
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [usePreGenerated, setUsePreGenerated] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    console.log('🔍 AudioPlayer props:', { exerciseId, language, hasText: !!text });
    
    // Try to use pre-generated audio file if exerciseId is provided
    // Note: We only have English audio files pre-generated (320 files)
    // Always use English MP3 files regardless of language prop
    if (exerciseId) {
      const audioPath = `/audio/${exerciseId}-en.mp3`;
      console.log('🎵 Attempting to load pre-generated audio:', audioPath);
      
      // Create audio element and try to load
      audioRef.current = new Audio(audioPath);
      audioRef.current.onended = () => setIsPlaying(false);
      audioRef.current.onerror = (error) => {
        console.warn('❌ Pre-generated audio failed, falling back to Web Speech API', error);
        setUsePreGenerated(false);
      };
      audioRef.current.oncanplaythrough = () => {
        console.log('✅ Pre-generated audio loaded successfully');
        setUsePreGenerated(true);
      };
    } else {
      console.log('ℹ️ No exerciseId provided, will use Web Speech API');
    }
    
    // Check if Web Speech API is supported (fallback)
    if (!('speechSynthesis' in window)) {
      setIsSupported(false);
      console.warn('Web Speech API not supported in this browser');
      return;
    }

    // Load voices (some browsers need this)
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };

    loadVoices();
    
    // Some browsers fire this event when voices are loaded
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    // Cleanup
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [exerciseId, language]);

  useEffect(() => {
    if (autoPlay && isSupported) {
      playAudio();
    }
  }, [text, autoPlay]);

  const playAudio = () => {
    if (!text) return;
    
    // Try pre-generated audio first (high-quality female voice from Google Cloud TTS)
    if (usePreGenerated && audioRef.current) {
      console.log('🎵 Using pre-generated audio (Google Cloud TTS - Female voice)');
      audioRef.current.playbackRate = speed;
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(error => {
          console.error('Error playing pre-generated audio:', error);
          // Fallback to Web Speech API with dual voice
          playWithWebSpeech();
        });
      return;
    }
    
    // Fallback: Use Web Speech API with dual voice (male + female)
    console.log('🎵 Using Web Speech API (dual voice: male + female)');
    playWithWebSpeech();
  };
  
  const playWithWebSpeech = () => {
    if (!isSupported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const voices = window.speechSynthesis.getVoices();
    console.log('📢 Total voices available:', voices.length);
    console.log('📢 All voices:', voices.map(v => `${v.name} (${v.lang})`));
    
    if (voices.length === 0) {
      console.warn('⚠️ No voices available');
      return;
    }
    
    const voiceLang = language === 'en' ? 'en' : 'vi';
    
    // Filter voices by language first
    let langVoices = voices.filter(voice => 
      voice.lang.toLowerCase().startsWith(voiceLang.toLowerCase())
    );
    console.log(`📢 Voices for ${voiceLang}:`, langVoices.map(v => v.name));
    
    // If no voices for requested language, fallback to English
    if (langVoices.length === 0) {
      console.warn(`⚠️ No voices found for language: ${voiceLang}, falling back to English`);
      langVoices = voices.filter(voice => 
        voice.lang.toLowerCase().startsWith('en')
      );
      if (langVoices.length === 0) {
        console.error('❌ No English voices found either!');
        return;
      }
      console.log(`📢 Using English voices:`, langVoices.map(v => v.name));
    }
    
    // Find male voice (David, Mark, etc.)
    const maleKeywords = ['david', 'mark', 'james', 'male'];
    let maleVoice = null;
    for (const keyword of maleKeywords) {
      maleVoice = langVoices.find(voice => 
        voice.name.toLowerCase().includes(keyword)
      );
      if (maleVoice) {
        console.log(`✅ Found male voice with keyword "${keyword}":`, maleVoice.name);
        break;
      }
    }
    
    // Find female voice (Zira, Hazel, etc.)
    const femaleKeywords = [
      'zira', 'hazel', 'susan', 'samantha', 'victoria', 'karen', 'moira',
      'catherine', 'joanna', 'kendra', 'kimberly', 'salli', 'nicole',
      'emma', 'amy', 'jenny', 'aria', 'female'
    ];
    let femaleVoice = null;
    for (const keyword of femaleKeywords) {
      femaleVoice = langVoices.find(voice => 
        voice.name.toLowerCase().includes(keyword)
      );
      if (femaleVoice) {
        console.log(`✅ Found female voice with keyword "${keyword}":`, femaleVoice.name);
        break;
      }
    }
    
    // If no specific voices found, use first two available voices
    if (!maleVoice && langVoices.length > 0) {
      maleVoice = langVoices[0];
      console.log('⚠️ No male voice found, using first available:', maleVoice.name);
    }
    if (!femaleVoice && langVoices.length > 1) {
      femaleVoice = langVoices[1];
      console.log('⚠️ No female voice found, using second available:', femaleVoice.name);
    } else if (!femaleVoice && langVoices.length > 0) {
      femaleVoice = langVoices[0];
      console.log('⚠️ No female voice found, using first available:', femaleVoice.name);
    }
    
    // Create utterances for both voices
    const createUtterance = (voice: SpeechSynthesisVoice | null, isFemale: boolean) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'en' ? 'en-US' : 'vi-VN';
      utterance.rate = speed * 0.85;
      utterance.pitch = isFemale ? 1.2 : 1.0; // Higher pitch for female
      utterance.volume = 1;
      if (voice) utterance.voice = voice;
      return utterance;
    };
    
    if (!maleVoice || !femaleVoice) {
      console.error('❌ Cannot find both male and female voices');
      return;
    }
    
    setIsPlaying(true);
    
    // Play male voice first
    const maleUtterance = createUtterance(maleVoice, false);
    console.log('🎤 Playing male voice:', maleUtterance.voice?.name);
    
    maleUtterance.onend = () => {
      // After male voice finishes, play female voice
      const femaleUtterance = createUtterance(femaleVoice || anyVoice, true);
      console.log('🎤 Playing female voice:', femaleUtterance.voice?.name);
      
      femaleUtterance.onend = () => {
        setIsPlaying(false);
      };
      
      femaleUtterance.onerror = (event) => {
        console.error('Female voice error:', event);
        setIsPlaying(false);
      };
      
      window.speechSynthesis.speak(femaleUtterance);
    };
    
    maleUtterance.onerror = (event) => {
      console.error('Male voice error:', event);
      // Still try female voice even if male fails
      const femaleUtterance = createUtterance(femaleVoice || anyVoice, true);
      femaleUtterance.onend = () => setIsPlaying(false);
      femaleUtterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(femaleUtterance);
    };
    
    // Start with male voice
    window.speechSynthesis.speak(maleUtterance);
  };

  const stopAudio = () => {
    if (usePreGenerated && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    } else {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  if (!isSupported) {
    return null; // Don't show button if not supported
  }

  if (!showButton) {
    return null;
  }

  return (
    <button
      onClick={isPlaying ? stopAudio : playAudio}
      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${
        isPlaying
          ? 'bg-primary text-white animate-pulse'
          : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
      } ${className}`}
      title={isPlaying ? 'Stop audio' : 'Play audio'}
    >
      {isPlaying ? (
        <>
          <VolumeX size={18} />
          <span className="text-sm font-medium">Stop</span>
        </>
      ) : (
        <>
          <Volume2 size={18} />
          <span className="text-sm font-medium">🔊 Listen</span>
        </>
      )}
    </button>
  );
};

export default AudioPlayer;

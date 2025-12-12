// Sound Manager for audio feedback
// In production, replace with actual audio files

class SoundManager {
  private enabled: boolean = true;
  private volume: number = 0.5;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  // Play sound effects using Web Audio API or HTML5 Audio
  private playTone(frequency: number, duration: number) {
    if (!this.enabled) return;

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(this.volume, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Audio not supported:', error);
    }
  }

  playCorrect() {
    // Happy ascending tones
    this.playTone(523.25, 0.1); // C5
    setTimeout(() => this.playTone(659.25, 0.1), 100); // E5
    setTimeout(() => this.playTone(783.99, 0.2), 200); // G5
  }

  playIncorrect() {
    // Gentle descending tone
    this.playTone(392.00, 0.15); // G4
    setTimeout(() => this.playTone(329.63, 0.2), 150); // E4
  }

  playClick() {
    this.playTone(800, 0.05);
  }

  playLevelUp() {
    // Triumphant ascending scale
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.15), i * 100);
    });
  }

  playAchievement() {
    // Fanfare
    this.playTone(523.25, 0.2);
    setTimeout(() => this.playTone(659.25, 0.2), 200);
    setTimeout(() => this.playTone(783.99, 0.3), 400);
  }

  playHint() {
    this.playTone(440, 0.1); // A4
  }

  // Text-to-Speech for vocabulary
  speak(text: string, lang: 'en' | 'vi' = 'en') {
    if (!this.enabled) return;

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'en' ? 'en-US' : 'vi-VN';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = this.volume;
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.warn('Speech synthesis not supported:', error);
    }
  }

  stopSpeaking() {
    window.speechSynthesis.cancel();
  }
}

export const soundManager = new SoundManager();

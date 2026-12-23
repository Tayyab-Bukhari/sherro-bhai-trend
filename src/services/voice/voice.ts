import { NativeModules } from 'react-native';

type NativeVoice = {
  play: (name: string) => Promise<null>;
  stop: () => void;
};

const native = (): NativeVoice | undefined => NativeModules.SherroVoice;

export const voice = {
  /**
   * Plays `assets/voices/voice_<clipId>.mp3`. Resolves when it ends or is cut
   * off. Returns null if this build has no sound module.
   */
  play: (clipId: string) => native()?.play(`voice_${clipId}`) ?? null,
  stop: () => native()?.stop(),
};

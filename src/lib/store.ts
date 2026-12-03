import { create } from 'zustand';
import { Profile } from '@/src/types';

interface AppState {
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
}));

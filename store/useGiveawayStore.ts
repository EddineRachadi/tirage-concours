import { create } from "zustand";
import {
  ConnectionSettings,
  Criteria,
  Participant,
  emptyCriteria,
} from "@/types/giveaway";

interface GiveawayStore {
  settings: ConnectionSettings;
  criteria: Criteria;
  participants: Participant[];
  isLoading: boolean;
  error: string | null;
  winners: Participant[];

  updateSettings: (data: Partial<ConnectionSettings>) => void;
  updateCriteria: (data: Partial<Criteria>) => void;
  setParticipants: (participants: Participant[]) => void;
  toggleFollowsPage: (id: string) => void;
  toggleLiked: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setWinners: (winners: Participant[]) => void;
  reset: () => void;
}

export const useGiveawayStore = create<GiveawayStore>((set) => ({
  settings: { platform: "facebook", accessToken: "", postId: "" },
  criteria: emptyCriteria,
  participants: [],
  isLoading: false,
  error: null,
  winners: [],

  updateSettings: (data) =>
    set((state) => ({ settings: { ...state.settings, ...data } })),

  updateCriteria: (data) =>
    set((state) => ({ criteria: { ...state.criteria, ...data } })),

  setParticipants: (participants) => set({ participants, winners: [] }),

  toggleFollowsPage: (id) =>
    set((state) => ({
      participants: state.participants.map((p) =>
        p.id === id ? { ...p, followsPage: !p.followsPage } : p
      ),
    })),

  toggleLiked: (id) =>
    set((state) => ({
      participants: state.participants.map((p) =>
        p.id === id ? { ...p, liked: !p.liked } : p
      ),
    })),

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setWinners: (winners) => set({ winners }),

  reset: () =>
    set({
      participants: [],
      winners: [],
      error: null,
    }),
}));

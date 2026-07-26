import { create } from 'zustand';

interface UserStore {
  user: any;
  setUser: (user: any) => void;
  clearUser: () => void;
  isAdmin: () => boolean;
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,

  setUser: (user) => set({ user }),

  clearUser: () => set({ user: null }),

  isAdmin: () => {
    const user = get().user;
    return user?.user_metadata?.role === 'admin';
  },
}));

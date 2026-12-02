import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserState {
  id: string | undefined;
  /** admin | member: a permission, not what someone registered as */
  access: "admin" | "member" | undefined;
}

export interface UserActions {
  setId: (id?: string) => void;
  setAccess: (access: UserState["access"]) => void;
}

export type UserStore = UserState & UserActions;

export const defaultInitState: UserState = {
  id: undefined,
  access: undefined,
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      ...defaultInitState,
      setId: (id?: string) => set(() => ({ id })),
      setAccess: (access: UserState["access"]) => set(() => ({ access })),
    }),
    {
      name: "user",
    }
  )
);

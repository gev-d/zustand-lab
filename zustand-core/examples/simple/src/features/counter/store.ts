import { create } from "zustand";

interface ICounterState {
  count: number;
  step: number;
}

interface ICounterActions {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setStep: (step: number) => void;
}

type TCounterStore = ICounterState & ICounterActions;

export const useCounterStore = create<TCounterStore>((set) => ({
  count: 0,
  step: 1,
  increment: () => set((state) => ({ count: state.count + state.step })),
  decrement: () => set((state) => ({ count: state.count - state.step })),
  reset: () => set({ count: 0 }),
  setStep: (step) => set({ step }),
}));

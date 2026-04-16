import { create } from "zustand";

interface FirewallState {
  firewalls: any[];
  setFirewalls: (firewalls: any[]) => void;
  selectedFirewallId: string | null;
  setSelectedFirewallId: (id: string | null) => void;
}

export const useFirewallStore = create<FirewallState>((set) => ({
  firewalls: [],
  setFirewalls: (firewalls) => set({ firewalls }),
  selectedFirewallId: null,
  setSelectedFirewallId: (id) => set({ selectedFirewallId: id }),
}));

interface PolicyState {
  policies: any[];
  setPolicies: (policies: any[]) => void;
}

export const usePolicyStore = create<PolicyState>((set) => ({
  policies: [],
  setPolicies: (policies) => set({ policies }),
}));

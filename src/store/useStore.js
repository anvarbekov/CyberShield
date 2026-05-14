import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCyberStore = create(
  persist(
    (set, get) => ({
      // ── Sidebar ──────────────────────────────
      sidebarCollapsed: false,
      setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

      // ── Active Threats ───────────────────────
      activeThreats: [],
      setActiveThreats: (threats) => set({ activeThreats: threats }),
      addThreat: (threat) => set((s) => ({
        activeThreats: [threat, ...s.activeThreats].slice(0, 100),
      })),
      clearThreats: () => set({ activeThreats: [] }),

      // ── Dashboard Preferences ────────────────
      dashboardLayout: 'default',
      setDashboardLayout: (layout) => set({ dashboardLayout: layout }),

      autoRefreshInterval: 8000,
      setAutoRefreshInterval: (ms) => set({ autoRefreshInterval: ms }),

      // ── Risk Score Cache ─────────────────────
      lastRiskScore: null,
      lastRiskAssessment: null,
      setRiskData: (score, assessment) => set({
        lastRiskScore: score,
        lastRiskAssessment: assessment,
      }),

      // ── Notification Settings ────────────────
      notificationsEnabled: true,
      setNotificationsEnabled: (v) => set({ notificationsEnabled: v }),

      criticalOnly: false,
      setCriticalOnly: (v) => set({ criticalOnly: v }),

      // ── Terminal History ─────────────────────
      terminalHistory: [],
      addTerminalCommand: (cmd) => set((s) => ({
        terminalHistory: [...s.terminalHistory, cmd].slice(-50),
      })),
      clearTerminalHistory: () => set({ terminalHistory: [] }),
    }),
    {
      name: 'cybershield-store',
      partialize: (s) => ({
        sidebarCollapsed: s.sidebarCollapsed,
        dashboardLayout: s.dashboardLayout,
        autoRefreshInterval: s.autoRefreshInterval,
        notificationsEnabled: s.notificationsEnabled,
        criticalOnly: s.criticalOnly,
      }),
    }
  )
);

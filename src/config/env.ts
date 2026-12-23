/** Single place for runtime switches. */
export const env = {
  /** true = dummy data and dummy traffic. Set false once a real backend exists. */
  useMockApi: true,
  apiBaseUrl: 'https://api.example.com',
  mock: {
    latencyMs: [150, 500] as [number, number],
    /** 0..1. Raise to test error and retry screens. */
    failureRate: 0,
  },
};

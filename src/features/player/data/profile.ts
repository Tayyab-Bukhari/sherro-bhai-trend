/** Dummy account. */
export type Profile = { name: string; title: string; id: string };

/** Shown to guests. Sherro Bhai is the host, never a player. */
export const guestProfile: Profile = {
  name: 'Guest Challenger',
  title: 'Hot Seat Hopeful',
  id: '#GGM-00001',
};

export const profile: Profile = {
  name: 'Raza Khan',
  title: 'Gop Gop Mogul',
  id: '#GGM-88412',
};

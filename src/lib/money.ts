/** Thousands with a comma, the same on the server and in every browser. */
export const number = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** The space is a non-breaking one, so the amount never leaves its currency. */
export const cop = (amount: number) => `COP\u00a0${number(amount)}`;

export const metres = (m: number) => `${number(m)}\u00a0m`;

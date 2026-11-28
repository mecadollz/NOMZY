export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
export const pct = (orig: number, now: number) => Math.round(((orig - now) / orig) * 100);

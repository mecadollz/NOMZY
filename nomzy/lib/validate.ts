export const ageFrom = (dob: string) => { const d = new Date(dob), n = new Date(); let a = n.getFullYear() - d.getFullYear();
  if (n.getMonth() < d.getMonth() || (n.getMonth() === d.getMonth() && n.getDate() < d.getDate())) a--; return a; };
export const dobError = (dob: string) => !dob || isNaN(Date.parse(dob)) ? "Enter your date of birth" : ageFrom(dob) < 18 ? "You must be 18 or older to create an account" : ageFrom(dob) > 110 ? "Enter a valid date of birth" : "";
export const phoneError = (p: string) => /^(\+234|0)[789][01]\d{8}$/.test(p.replace(/\s/g, "")) ? "" : "Enter a valid Nigerian phone number (e.g. 0803 123 4567)";
export const emailError = (e: string) => /^\S+@\S+\.\S+$/.test(e) ? "" : "Enter a valid email address";
export const passwordError = (p: string) => p.length < 8 ? "Password must be at least 8 characters" : !/\d/.test(p) || !/[A-Za-z]/.test(p) ? "Use letters and numbers" : "";

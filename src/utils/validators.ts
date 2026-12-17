export const isEmail = (v: string = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const required = (v: string = '') => v.trim().length > 1;

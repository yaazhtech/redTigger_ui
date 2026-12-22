export const euro = (n: number) => `€${Number(n).toFixed(0)}`;
export const dateDE = (iso: string) => new Date(iso).toLocaleDateString('de-DE');

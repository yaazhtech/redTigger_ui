export const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong');

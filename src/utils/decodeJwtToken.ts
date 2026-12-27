export const decodeJwtToken = (token: string): { exp?: number } | null => {
  try {
    const payload = token.split('.')[1];
    if (!payload) {
      return null;
    }

    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(normalized)) as { exp?: number };
  } catch {
    return null;
  }
};

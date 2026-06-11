export const mergeAllowedKeys = <T extends object>(
  state: T,
  payload: Partial<T>
): void => {
  Object.keys(payload).forEach((key) => {
    const k = key as keyof T;

    if (Object.hasOwn(state, k)) {
      const value = payload[k];
      if (value !== undefined) {
        state[k] = value;
      }
    }
  });
};
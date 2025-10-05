export const success = (data) => ({ data });
export const error = (code, message, field) => ({
  error: { code, field, message }
});

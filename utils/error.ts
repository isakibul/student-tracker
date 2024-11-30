export interface AppError extends Error {
  status?: number;
}

const error = (msg = "Something went wrong", status = 500): AppError => {
  const err: AppError = new Error(msg);
  err.status = status;
  return err;
};

export default error;


export const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: { code: "SERVER_ERROR", message: err.message || "Internal Server Error" }
  });
};

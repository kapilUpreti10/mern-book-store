const globalErrHanler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || "error";
  const message = err.message || "Something went wrong";
  const stack = err.stack || "unknown error";
  const name = err.name || undefined;

  if (process.env.NODE_ENV === "development") {
    res.status(statusCode).json({
      status,
      name,
      message,
      stack,
    });
  } else if (process.env.NODE_ENV === "production") {
    res.status(statusCode).json({
      status,
      message,
    });
  }
};
export default globalErrHanler;

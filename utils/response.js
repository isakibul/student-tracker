const sendSuccess = (res, data, message = "Success", statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const sendError = (res, message = "Something went wrong", statusCode = 500, errors) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
};

const sendPaginated = (res, paginatedResult, message = "Success") => {
  return res.status(200).json({
    success: true,
    message,
    ...paginatedResult,
  });
};

module.exports = { sendSuccess, sendError, sendPaginated };

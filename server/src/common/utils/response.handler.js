class ResponseHandler {
  static success(res, message, data = null, status = 200) {
    return res.status(status).json({
      success: true,
      status,
      message,
      data,
    });
  }

  static error(res, message, status = 500, data = null) {
    return res.status(status).json({
      success: false,
      status,
      message,
      data,
    });
  }
}

export default ResponseHandler;
class HttpException extends Error {
  constructor(message, statusCode = 500) {
    super(message);

    this.statusCode = statusCode;
    this.name = "HttpException";

    Error.captureStackTrace(this, this.constructor);
  }
}

export default HttpException;
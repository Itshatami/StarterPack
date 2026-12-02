import ResponseHandler from "../utils/response.handler.js";

class AllExceptionHandler {
  static handle(app) {
    app.use((err, req, res, next) => {
      console.error(err);

      const status = err.statusCode || 500;

      return ResponseHandler.error(
        res,
        status === 500 ? "Internal server error" : err.message,
        status
      );
    });
  }
}

export default AllExceptionHandler;
import ResponseHandler from "../utils/response.handler.js";

class AllExceptionHandler {
  static handle(app) {
    app.use((err, req, res, next) => {
      console.error(err);

      const status = err.statusCode || 500;

      return ResponseHandler.error(
        res,
        err.message || "Internal server error",
        status
      );
    });
  }
}

export default AllExceptionHandler;
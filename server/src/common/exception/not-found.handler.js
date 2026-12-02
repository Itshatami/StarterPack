import ResponseHandler from "../utils/response.handler.js";

class NotFoundHandler {
  static handle(app) {
    app.use((req, res, next) => {
      return ResponseHandler.error(
        res,
        "Route not found",
        404
      );
    });
  }
}

export default NotFoundHandler;
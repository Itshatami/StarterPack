import autoBind from "auto-bind";

import CategoryMessages from "./category.messages.js";
import categoryService from "./category.service.js";
import ResponseHandler from "../../common/utils/response.handler.js";

class CategoryController {
  #service;

  constructor() {
    autoBind(this);
    this.#service = categoryService;
  }

  async create(req, res, next) {
    try {
      const { name, slug, icon, parent } = req.body;

      const category = await this.#service.create({
        name,
        slug,
        icon,
        parent,
      });

      return ResponseHandler.success(
        res,
        CategoryMessages.Created,
        category,
        201
      );
    } catch (error) {
      next(error);
    }
  }

  async find(req, res, next) {
    try {
      const categories = await this.#service.find();

      return ResponseHandler.success(
        res,
        CategoryMessages.Found,
        categories
      );
    } catch (error) {
      next(error);
    }
  }

  async remove(req, res, next) {
    try {
      const { id } = req.params;

      await this.#service.remove(id);

      return ResponseHandler.success(
        res,
        CategoryMessages.Delete
      );
    } catch (error) {
      next(error);
    }
  }
}

export default new CategoryController();
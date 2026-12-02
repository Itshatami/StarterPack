import autoBind from "auto-bind";
import { isValidObjectId } from "mongoose";
import slugify from "slugify";

import CategoryModel from "./category.model.js";
import CategoryMessages from "./category.messages.js";

import HttpException from "../../common/exception/http.exception.js";

class CategoryService {
  #model;

  constructor() {
    autoBind(this);
    this.#model = CategoryModel;
  }

  async create(categoryDTO) {
    if (categoryDTO.parent) {
      if (!isValidObjectId(categoryDTO.parent)) {
       throw new HttpException(CategoryMessages.InvalidParentId, 400);
      }

      const parent = await this.checkExistById(categoryDTO.parent);

      categoryDTO.parents = [...parent.parents, parent._id];
    }

    categoryDTO.slug = slugify(
      categoryDTO.slug || categoryDTO.name,
      {
        trim: true,
        replacement: "_",
        lower: true,
      }
    );

    await this.alreadyExistBySlug(categoryDTO.slug);

    return this.#model.create(categoryDTO);
  }

  async find() {
    return this.#model.find({
      parent: { $exists: false },
    });
  }

  async remove(id) {
    if (!isValidObjectId(id)) {
throw new HttpException(CategoryMessages.InvalidId, 400);
    }

    await this.checkExistById(id);

    const hasChildren = await this.#model.exists({
      parent: id,
    });

    if (hasChildren) {
throw new HttpException(CategoryMessages.CannotDeleteWithChildren, 409);    }

    await this.#model.deleteOne({ _id: id });
  }

  async checkExistById(id) {
    const category = await this.#model.findById(id);

    if (!category) {
throw new HttpException(CategoryMessages.CategoryNotFound, 404);
    }

    return category;
  }

  async checkExistBySlug(slug) {
    const category = await this.#model.findOne({ slug });

    if (!category) {
throw new HttpException(CategoryMessages.CategoryNotFound, 404);
    }

    return category;
  }

  async alreadyExistBySlug(slug) {
    const category = await this.#model.exists({ slug });

    if (category) {
throw new HttpException(CategoryMessages.SlugAlreadyExist, 409);
    }
  }
}

export default new CategoryService();
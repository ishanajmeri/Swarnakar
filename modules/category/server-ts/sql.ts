import {
  camelizeKeys,
  decamelizeKeys
  //  decamelize
} from 'humps';
import {
  Model
  // raw
} from 'objection';
import {
  knex
  // returnId
  //  orderedFor
} from '@gqlapp/database-server-ts';
// import { has } from 'lodash';

Model.knex(knex);

const eager = '[sub_categories.[sub_sub_categories]]';

export class Category extends Model {
  // private id: any;

  static get tableName() {
    return 'category';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      sub_categories: {
        relation: Model.HasManyRelation,
        modelClass: SubCategory,
        join: {
          from: 'category.id',
          to: 'sub_category.category_id'
        }
      }
    };
  }

  public async categories() {
    return camelizeKeys(
      await Category.query()
        .eager(eager)
        .orderBy('id', 'desc')
    );
  }

  public async category(id: number) {
    const res = camelizeKeys(
      await Category.query()
        .findById(id)
        .eager(eager)
        .orderBy('id', 'desc')
    );
    return res;
  }

  public async addCategory(input: any) {
    const res = await Category.query().insertGraph(decamelizeKeys(input));
    return res.id;
  }

  public async updateCategory(input: any) {
    const res = await Category.query().upsertGraph(decamelizeKeys(input));
    return res.id;
  }

  public async deleteCategory(id: number) {
    return knex('category')
      .where({ id })
      .del();
  }
}

export class SubCategory extends Model {
  static get tableName() {
    return 'sub_category';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      category: {
        relation: Model.BelongsToOneRelation,
        modelClass: Category,
        join: {
          from: 'sub_category.category_id',
          to: 'category.id'
        }
      },
      sub_sub_categories: {
        relation: Model.HasManyRelation,
        modelClass: SubSubCategory,
        join: {
          from: 'sub_category.id',
          to: 'sub_sub_category.sub_category_id'
        }
      }
    };
  }
}

export class SubSubCategory extends Model {
  static get tableName() {
    return 'sub_sub_category';
  }

  static get idColumn() {
    return 'id';
  }

  static get relationMappings() {
    return {
      category: {
        relation: Model.BelongsToOneRelation,
        modelClass: SubCategory,
        join: {
          from: 'sub_sub_category.sub_category_id',
          to: 'sub_category.id'
        }
      }
    };
  }
}


export default Category;
import { has } from "lodash";
import { Model, raw } from "objection";
import { camelizeKeys, decamelizeKeys, decamelize } from "humps";

import { knex, returnId } from "@gqlapp/database-server-ts";

Model.knex(knex);

export interface Identifier {
  id: number;
}
interface HomeBannerInput {
  label: string;
  link: string;
  image: string;
}

export default class Home extends Model {
  private id: any;

  public homes() {
    return knex.select();
  }

  public async homeBanners(label: string) {
    if (label) {
      return camelizeKeys(await HomeBanner.query().where('label', '=', label.toLowerCase()));
    } else {
      return camelizeKeys(await HomeBanner.query());
    }
  }
  public async homeBanner(id: number) {
    return camelizeKeys(await HomeBanner.query().findById(id));
  }

  public async addHomeBanner(input: HomeBannerInput & Identifier) {
    return camelizeKeys(await HomeBanner.query().insertGraph(decamelizeKeys(input)));
  }

  public async editHomeBanner(input: HomeBannerInput & Identifier) {
    return camelizeKeys(await HomeBanner.query().upsertGraph(decamelizeKeys(input)));
  }

  public deleteHomeBanner(id: number) {
    return knex('home_banner')
      .where('id', '=', id)
      .del();
  }
}

// HomeBanner model.
class HomeBanner extends Model {
  static get tableName() {
    return "home_banner";
  }

  static get idColumn() {
    return "id";
  }

  // static get relationMappings() {
  //   return {
  //     listing: {
  //       relation: Model.,
  //       modelClass: ,
  //       join: {
  //         from: "",
  //         to: "",
  //       },
  //     },
  //   };
  // }
}

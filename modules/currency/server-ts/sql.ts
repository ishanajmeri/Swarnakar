import { knex } from '@gqlapp/database-server-ts';

export default class Currency {
  public currencys() {
    return knex.select();
  }
}

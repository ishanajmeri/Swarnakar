import update from "immutability-helper";
import { CurrencyTable } from "@gqlapp/currency-common";
import CURRENCY_STATE_QUERY from "../graphql/CurrencyStateQuery.client.graphql";
console.log("currency table", CurrencyTable);
const TYPE_CURRENCY_STATE = "CurrencyState";

const defaults = {
  currencyState: {
    currency: CurrencyTable.INR,
    value: 1,
    __typename: TYPE_CURRENCY_STATE,
  },
};

const resolvers = {
  Mutation: {
    updateCurrencyState: (_, { currency, value }, { cache }) => {
      console.log("updateCurrencyState", currency, value);
      const { currencyState } = cache.readQuery({
        query: CURRENCY_STATE_QUERY,
      });

      const newCurrencyState = update(currencyState, {
        currency: { $set: currency },
        value: { $set: value },
      });

      cache.writeData({
        data: {
          currencyState: newCurrencyState,
          __type: TYPE_CURRENCY_STATE,
        },
      });

      return null;
    },
  },
};

export default {
  defaults,
  resolvers,
};

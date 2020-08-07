import { graphql } from 'react-apollo';
import { PLATFORM, removeTypename } from '@gqlapp/core-common';
import update from 'immutability-helper';
import { message } from 'antd';

// Query
import CURRENCY_STATE_QUERY from '../graphql/CurrencyStateQuery.client.graphql';

// Mutation
import UPDATE_CURRENCY_STATE from '../graphql/UpdateCurrencyState.client.graphql';

import settings from '../../../../settings';

const limit =
  PLATFORM === 'web' || PLATFORM === 'server' ? settings.pagination.web.itemsNumber : settings.pagination.mobile.itemsNumber;

const withCurrencyState = Component =>
  graphql(CURRENCY_STATE_QUERY, {
    props({ data: { currencyState, loading } }) {
      return {...removeTypename(currencyState), loadingCurrencyState:loading};
    },
  })(Component);


const withUpdatingState = Component =>
  graphql(UPDATE_CURRENCY_STATE, {
    props: ({ mutate }) => ({
      onStateChange(input) {
        // console.log("searchtext", searchText);
        mutate({ variables: {...input } });
      },
      
    }),
  })(Component);


export {
  withCurrencyState,
  withUpdatingState
};

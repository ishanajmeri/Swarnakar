import React from 'react';
import { graphql } from 'react-apollo';
import { message } from 'antd';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';

import AddHomeBannerView from '../components/AddHomeBannerView.web';

import ADD_HOME_BANNER from '../graphql/AddHomeBanner.graphql';
// import { withAddHomeBanner } from './ListingOperations';

const AddHomeBanner = props => {
  console.log('props', props);
  return <AddHomeBannerView {...props} />;
};

export default compose(
  graphql(ADD_HOME_BANNER, {
    props: ({ ownProps: { history }, mutate }) => ({
      addHomeBanner: async values => {
        message.destroy();
        message.loading('Please wait...', 0);
        try {
          await mutate({
            variables: {
              input: values,
            },
            optimisticResponse: {
              __typename: 'Mutation',
              addHomeBanner: {
                __typename: 'HomeBanner',
                ...values,
              },
            },
          });

          message.destroy();
          message.success('Home banner added.');
          history.push('/home-banners');
        } catch (e) {
          message.destroy();
          message.error("Couldn't perform the action");
          console.error(e);
        }
      },
    }),
  }),
  translate('listing')
)(AddHomeBanner);

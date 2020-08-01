import React from 'react';
import { graphql } from 'react-apollo';
import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { message } from 'antd';

import { PropTypes } from 'prop-types';
// import { withHomeBanner, withEditHomeBanner, updateHomeBannerState } from './HomeBannerOperations';

import HOME_BANNER_QUERY from '../graphql/HomeBannerQuery.graphql';
import EDIT_BANNER_QUERY from '../graphql/EditHomeBanner.graphql';

import EditHomeBannerView from '../components/EditHomeBannerView.web';
// import { useHomeBannerWithSubscription } from './withSubscriptions';

const EditHomeBanner = props => {
  // const { updateQuery, subscribeToMore, homeBanner, history } = props;
  // const homeBannersUpdated = useHomeBannerWithSubscription(subscribeToMore, homeBanner && homeBanner.id);

  // useEffect(() => {
  //   if (homeBannersUpdated) {
  //     updateHomeBannerState(homeBannersUpdated, updateQuery, history);
  //   }
  // });
  console.log('props', props);
  return <EditHomeBannerView {...props} />;
};

EditHomeBanner.propTypes = {
  updateQuery: PropTypes.func,
  subscribeToMore: PropTypes.func,
  homeBanner: PropTypes.object,
  history: PropTypes.object,
};

export default compose(
  graphql(HOME_BANNER_QUERY, {
    options: props => {
      // console.log(props);
      let id = 0;
      if (props.match) {
        id = props.match.params.id;
      } else if (props.navigation) {
        id = props.navigation.state.params.id;
      }

      return {
        variables: { id: Number(id) },
      };
    },
    props({ data: { loading, error, homeBanner, subscribeToMore, updateQuery } }) {
      if (error) throw new Error(error);
      return { loading, homeBanner, subscribeToMore, updateQuery };
    },
  }),
  graphql(EDIT_BANNER_QUERY, {
    props: ({ ownProps: { history }, mutate }) => ({
      editHomeBanner: async values => {
        message.destroy();
        message.loading('Please wait...', 0);
        try {
          // console.log('input', input);
          await mutate({
            variables: {
              input: values,
            },
          });
          message.destroy();
          message.success('Changes Saved.');
          history.push('/home-banners');
        } catch (e) {
          message.destroy();
          message.error("Couldn't perform the action");
          console.error(e);
        }
      },
    }),
  }),
  //  withHomeBanner, withEditHomeBanner,
  translate('homeBanner')
)(EditHomeBanner);

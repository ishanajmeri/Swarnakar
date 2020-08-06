import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import update from 'immutability-helper';
import Helmet from 'react-helmet';
import { Link } from 'react-router-dom';
import { graphql } from 'react-apollo';
import { message } from 'antd';

import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { Button, PageLayout } from '@gqlapp/look-client-react';
import settings from '@gqlapp/config';

import HOME_BANNERS_QUERY from '../graphql/HomeBannersQuery.graphql';
import DELETE_HOME_BANNER from '../graphql/DeleteHomeBanner.graphql';

import HomeBannerListView from '../components/HomeBannerListView';
import HOME_BANNER_SUBSCRIPTION from '../graphql/HomeBannerSubscription.graphql';

const HomeBanner = props => {
  const {
    // refetch,
    subscribeToMore,
  } = props;

  useEffect(() => {
    const subscribe = subscribeToHomeBanners(subscribeToMore);
    // refetch();
    return () => subscribe();
  });
  const renderMetaData = () => (
    <Helmet
      title={`${settings.app.name} - ${'HomeBanner-Admin'}`}
      meta={[
        {
          name: 'description',
          content: `${settings.app.name} - ${'View and edit HomeBanner'}`,
        },
      ]}
    />
  );
  console.log('admin blog', props);
  return (
    <PageLayout>
      {renderMetaData()}
      <h2>HomeBanner</h2>
      <Link to="/new/home-banner">
        <Button color="primary">{props.t('home.btn.add')}</Button>
      </Link>
      <hr />
      <HomeBannerListView {...props} />
    </PageLayout>
  );
};
const subscribeToHomeBanners = subscribeToMore =>
  subscribeToMore({
    document: HOME_BANNER_SUBSCRIPTION,
    updateQuery: (
      prev,
      {
        subscriptionData: {
          data: {
            homeBannerUpdated: { mutation, node },
          },
        },
      }
    ) => {
      let newResult = prev;
      if (mutation === 'CREATED') {
        newResult = onAddHomeBanners(prev, node);
      } else if (mutation === 'UPDATED') {
        newResult = onEditHomeBanners(prev, node);
      } else if (mutation === 'DELETED') {
        newResult = onDeleteHomeBanners(prev, node.id);
      }
      return newResult;
    },
  });

function onAddHomeBanners(prev, node) {
  // check if it is duplicate
  if (prev.homeBanners.some(dC => dC.id === node.id)) {
    return prev;
  }

  return update(prev, {
    homeBanners: {
      $set: [...prev.homeBanners, node],
    },
  });
}

function onEditHomeBanners(prev, node) {
  const index = prev.homeBanners.findIndex(x => x.id === node.id);
  prev.homeBanners.splice(index, 1, node);

  return update(prev, {
    homeBanners: {
      $set: [...prev.homeBanners],
    },
  });
}

const onDeleteHomeBanners = (prev, id) => {
  const index = prev.homeBanners.findIndex(x => x.id === id);

  // ignore if not found
  if (index < 0) {
    return prev;
  }
  return update(prev, {
    homeBanners: {
      $splice: [[index, 1]],
    },
  });
};

export default compose(
  graphql(HOME_BANNERS_QUERY, {
    props({ data: { loading, error, homeBanners, subscribeToMore } }) {
      if (error) {
        throw new Error(error);
      }
      return { loading, homeBanners, subscribeToMore };
    },
  }),
  graphql(DELETE_HOME_BANNER, {
    props: ({ mutate }) => ({
      deleteHomeBanner: id => {
        mutate({
          variables: { id },
          optimisticResponse: {
            __typename: 'Mutation',
            deleteHomeBanner: {
              id: id,
              __typename: 'Home banner',
            },
          },
        }),
          message.warning('Home banner deleted.');
      },
    }),
  }),
  translate('home')
)(HomeBanner);

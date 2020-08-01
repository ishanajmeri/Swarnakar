import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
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

const HomeBanner = props => {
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

export default compose(
  graphql(HOME_BANNERS_QUERY, {
    props({ data: { loading, error, homeBanners } }) {
      if (error) {
        throw new Error(error);
      }
      return { loading, homeBanners };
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

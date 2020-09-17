import React from 'react';
import { graphql } from 'react-apollo';
import { withCurrentUser } from '@gqlapp/listing-client-react/containers/ListingOperations';
import { compose } from '@gqlapp/core-common';

import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';

import HOME_BANNERS_QUERY from '../graphql/HomeBannersQuery.graphql';

import HomeView from '../components/HomeView';

interface HomeProps {
  t: TranslateFunction;
}

class Home extends React.Component<HomeProps> {
  public render() {
    console.log('props', this.props);
    return <HomeView {...this.props} />;
  }
}

export default compose(
  withCurrentUser,
  graphql(HOME_BANNERS_QUERY, {
    options: props => {
      return {
        variables: { label: 'Carousel'.toLowerCase() }
      };
    },
    props({ data: { homeBanners, loading } }) {
      return { homeBannersCarousel: homeBanners, loading };
    }
  }),
  graphql(HOME_BANNERS_QUERY, {
    options: props => {
      return {
        variables: { label: 'Gem'.toLowerCase() }
      };
    },
    props({ data: { homeBanners, loading } }) {
      return { homeBannersGem: homeBanners, loading };
    }
  }),
  translate('home')
)(Home);

import React from 'react';
import {withCurrentUser} from '@gqlapp/listing-client-react/containers/ListingOperations';
import { compose } from '@gqlapp/core-common';

import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import HomeView from '../components/HomeView';

interface HomeProps {
  t: TranslateFunction;
}

class Home extends React.Component<HomeProps> {
  public render() {
    return <HomeView {...this.props} />;
  }
}

export default compose(withCurrentUser, (translate('home')))(Home);

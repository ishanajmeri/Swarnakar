import React from 'react';
import { PageLayout } from '@gqlapp/look-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import StaticPageComponent from '../components/StaticPageComponent';



class Pages extends React.Component {
  render() {

    return (
      <PageLayout type='home'>
        <StaticPageComponent title={'Terms Of Conditions'} />
        <div style={{minHeight:'100vh'}}>

        </div>

      </PageLayout>
    );
  }
}

export default translate('pages')(Pages);

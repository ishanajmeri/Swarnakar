import React from 'react';
import Helmet from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button, Divider } from 'antd';

import { PageLayout } from '@gqlapp/look-client-react';
import { TranslateFunction } from '@gqlapp/i18n-client-react';
import settings from '@gqlapp/config';

import ListingsFilter from '../containers/ListingsFilter';
import ListingListComponent from './ListingListComponent.web';

const renderMetaData = (t: TranslateFunction) => (
  <Helmet
    title={`${settings.app.name} - ${t('title')}`}
    meta={[{ name: 'description', content: `${settings.app.name} - ${t('meta')}` }]}
  />
);

const ListingsView = props => {
  const { t } = props;
  return (
    <PageLayout>
      {renderMetaData(t)}
      <Helmet
        title={`${settings.app.name} - ${t('list.title')}`}
        meta={[
          {
            name: 'description',
            content: `${settings.app.name} - ${t('list.meta')}`
          }
        ]}
      />
      <h2>{t('list.subTitle')}</h2>
      <Link to="/new/listing">
        <Button color="primary">{t('list.btn.add')}</Button>
      </Link>
      {/* <hr />
      <ListingFilterComponent {...props} /> */}
      <Divider />
      {!props.loading && (<ListingsFilter {...props} />)}
      <ListingListComponent {...props} />
    </PageLayout>
  );
};

export default ListingsView;

import React, { Fragment, Component } from 'react';
import Helmet from 'react-helmet';
import PropTypes from 'prop-types';
import { Spin, Divider } from 'antd';

import { translate } from '@gqlapp/i18n-client-react';
import { PageLayout } from '@gqlapp/look-client-react';

// import { Row, Col, Divider } from 'antd';
import SuggestedCardListComponent from './SuggestedCardListComponent';
import ListingsFilter from '../containers/ListingsFilter';
import settings from '../../../../settings';

// const { itemsNumber, type } = settings.pagination.web;

// const Loading = ({ t }) => <Loader text={t('listing.loadMsg')} />;
// Loading.propTypes = { t: PropTypes.func };

const ListingCatalogueView = props => {
  const { t, loading, listings, pageTitle, Nofilters } = props;

  const RenderListings = () => (
    <div>
      <h2 className="headingTop">
        <strong>{pageTitle}</strong>
        {React.createElement(
          'div',
          { className: 'content-underline' },
          <div key="line" className="title-line-wrapper" align="left">
            <div
              className="title-line"
              // style={{ transform: "translateX(-64px)" }}
            />
          </div>
        )}
      </h2>
      <br />
      {!props.loading && !Nofilters && <ListingsFilter {...props} />}
      {listings && listings.totalCount ? <SuggestedCardListComponent {...props} /> : <NoListingsMessage t={t} />}
    </div>
  );

  return (
    <PageLayout>
      <Helmet
        title={`${settings.app.name} - ${pageTitle}`}
        meta={[
          {
            name: 'description',
            content: `${settings.app.name} - ${t('list.meta')}`
          }
        ]}
      />
      {loading && (
        <div align="center">
          <Spin />
        </div>
      )}
      {listings && <RenderListings />}
    </PageLayout>
  );
};

ListingCatalogueView.propTypes = {
  t: PropTypes.func,
  loading: PropTypes.bool,
  listings: PropTypes.object
};

export default translate('listing')(ListingCatalogueView);

const NoListingsMessage = ({ t }) => <div className="text-center">{t('listing.noListingsMsg')}</div>;
NoListingsMessage.propTypes = { t: PropTypes.func };

import React from 'react';
import PropTypes from 'prop-types';
import { Spin , Divider } from 'antd';
import { translate } from '@gqlapp/i18n-client-react';
import SuggestedCardListComponent from './SuggestedCardListComponent';
import CategoryPageListingsFilter from './CategoryPageListingsFilter';

const CategoryPageListingsComponent = props => {
  const { t, loading, listings } = props;

  const RenderListings = () => (
    <div>
      <CategoryPageListingsFilter {...props}/>
      <Divider />
      <SuggestedCardListComponent {...props} />
    </div>
  );

  return (
    <>
      {loading &&<div align='center'> <Spin /></div>}
      {listings && listings.totalCount ? <RenderListings /> : !loading ? <NoListingsMessage t={t} /> : null}
    </>
  );
};

CategoryPageListingsComponent.propTypes = {
  t: PropTypes.func,
  loading: PropTypes.bool,
  listings: PropTypes.object
};

export default translate('listing')(CategoryPageListingsComponent);

const NoListingsMessage = ({ t }) => <div className="text-center">{t('listing.noListingsMsg')}</div>;
NoListingsMessage.propTypes = { t: PropTypes.func };

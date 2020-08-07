import React from "react";
import PropTypes from "prop-types";
import { Spin, Divider, Empty } from "antd";
import { translate } from "@gqlapp/i18n-client-react";
import SuggestedCardListComponent from "./SuggestedCardListComponent";
import CategoryPageListingsFilter from "./CategoryPageListingsFilter";

const CategoryPageListingsComponent = (props) => {
  const { t, loading, listings } = props;

  const RenderListings = () => (
    <div>
      <CategoryPageListingsFilter {...props} />
      <Divider />
      {listings && listings.totalCount ? (
        <SuggestedCardListComponent {...props} />
      ) : (
        <NoListingsMessage t={t} />
      )}
    </div>
  );

  return (
    <>
      {loading ? (
        <div align="center">
          {" "}
          <Spin />
        </div>
      ) : (
        <RenderListings />
      )}
    </>
  );
};

CategoryPageListingsComponent.propTypes = {
  t: PropTypes.func,
  loading: PropTypes.bool,
  listings: PropTypes.object,
};

export default translate("listing")(CategoryPageListingsComponent);

const NoListingsMessage = ({ t }) => (
  <div className="text-center"><Empty description='No Listings' /></div>
);
NoListingsMessage.propTypes = { t: PropTypes.func };

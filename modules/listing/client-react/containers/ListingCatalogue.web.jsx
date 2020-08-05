import React, { useEffect } from "react";
import { PropTypes } from "prop-types";

import { compose } from "@gqlapp/core-common";
import { translate } from "@gqlapp/i18n-client-react";

import ListingCatalogueView from "../components/ListingCatalogueView.web";
import { useListingsWithSubscription } from "./withSubscriptions";
import {
  withListings,
  updateListingsState,
  withFilterUpdating,
  withOrderByUpdating,
  withListingsState,
  withCurrentUser,
} from "./ListingOperations";
import { withCategories } from "@gqlapp/category-client-react/containers/CategoryOperations";

const ListingsCatalogue = (props) => {
  const { updateQuery, subscribeToMore, filter, onSearchTextChange, location } = props;
  const listingsUpdated = useListingsWithSubscription(subscribeToMore, filter);

  useEffect(() => {
    if (listingsUpdated) {
      updateListingsState(listingsUpdated, updateQuery);
    }
  });

  if(location && location.search && location.search !== ''){
    const searchT = location.search.substring(1);
    onSearchTextChange(searchT);
  }
  console.log("props catalogue listings", props);
  const pageTitle = "All Listings";
  return <ListingCatalogueView pageTitle={pageTitle} {...props} />;
};

ListingsCatalogue.propTypes = {
  subscribeToMore: PropTypes.func,
  filter: PropTypes.object,
  updateQuery: PropTypes.func,
};

export default compose(
  withCurrentUser,
  withListingsState,
  withListings,
  withFilterUpdating,
  withOrderByUpdating,
  withCategories,
  translate("listing")
)(ListingsCatalogue);

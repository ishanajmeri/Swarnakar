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
  const { updateQuery, subscribeToMore, filter, onSearchTextChange, location,      history
  } = props;
  const listingsUpdated = useListingsWithSubscription(subscribeToMore, filter);

  useEffect(() => {
    if (listingsUpdated) {
      updateListingsState(listingsUpdated, updateQuery);
    }
  });

    const filterss  = {
      searchText: "",
      category: "",
      lowerCost: 0,
      upperCost: 0,
      isActive: false,
      weightCategory: "",
      lowerWeight: 0,
      upperWeight: 0,
    };
  props.onFiltersRemove(filterss);
  if(location && location.search && location.search !== ''){
    const searchT = location.search.substring(1);
    onSearchTextChange(searchT);
  }
  console.log("props catalogue listings", props);
  const pageTitle = "All Listings";


  const onFiltersRemove = (filtersss) =>{
    console.log('onFilters remove')
    props.onFiltersRemove(filtersss);

    history && history.replace('/listing_catalogue', {
      search:''
    })
  }
  return <ListingCatalogueView pageTitle={pageTitle} {...props} onFiltersRemove={onFiltersRemove} />;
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

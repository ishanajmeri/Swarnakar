import { graphql } from "react-apollo";
import { PLATFORM, removeTypename } from "@gqlapp/core-common";
import update from "immutability-helper";
import { message } from "antd";

// Query
import CURRENT_USER_QUERY from "@gqlapp/user-client-react/graphql/CurrentUserQuery.graphql";
import CATEGORY_QUERY from "../graphql/CategoryQuery.graphql";
import CATEGORIES_QUERY from "../graphql/CategoriesQuery.graphql";
// import MY_LISTINGS_QUERY from "../graphql/MyListingsQuery.graphql";
// import USER_LISTINGS from "../graphql/UserListingsQuery.graphql";
// import MY_LISTINGS_BOOKMARK_QUERY from "../graphql/MyListingsBookmark.graphql";
// import LISTING_BOOKMARK_STATUS from "../graphql/ListingBookmarkStatus.graphql";
// import LISTINGS_STATE_QUERY from "../graphql/ListingsStateQuery.client.graphql";

// Mutation
// import ADD_LISTING from "../graphql/AddListing.graphql";
import EDIT_CATEGORY from "../graphql/EditCategory.graphql";
// import DELETE_LISTING from "../graphql/DeleteListing.graphql";
// import TOGGLE_LISTING_IS_ACTIVE from "../graphql/ToggleListingIsActive.graphql";
// import TOOGLE_LISTING_BOOKMARK from "../graphql/ToggleListingBookmark.graphql";
// import UPDATE_ORDER_BY_LISTING from "../graphql/UpdateOrderByListing.client.graphql";
// import UPDATE_LISTING_FILTER from "../graphql/UpdateListingFilter.client.graphql";

// import settings from "../../../../settings";

// const limit =
//   PLATFORM === "web" || PLATFORM === "server"
//     ? settings.pagination.web.itemsNumber
//     : settings.pagination.mobile.itemsNumber;

// const withListingsState = (Component) =>
//   graphql(LISTINGS_STATE_QUERY, {
//     props({ data: { listingsState } }) {
//       return removeTypename(listingsState);
//     },
//   })(Component);

const withCurrentUser = (Component) =>
  graphql(CURRENT_USER_QUERY, {
    props({ data: { loading, error, currentUser } }) {
      if (error) throw new Error(error);
      return { currentUserLoading: loading, currentUser };
    },
  })(Component);

const withCategories = (Component) =>
  graphql(CATEGORIES_QUERY, {
    props: ({ data }) => {
      const { loading, error, categories, subscribeToMore, updateQuery } = data;
      if (error) throw new Error(error);
      return {
        loading,
        categories,
        subscribeToMore,
        updateQueryCategories: updateQuery,
      };
    },
  })(Component);

// const updateListingsState = (ListingsUpdated, updateQuery) => {
//   const { mutation, node } = ListingsUpdated;
//   updateQuery((prev) => {
//     switch (mutation) {
//       case "CREATED":
//         return onAddListings(prev, node);
//       case "DELETED":
//         return onDeleteListings(prev, node.id);
//       case "UPDATED":
//         return onDeleteListings(prev, node.id);
//       default:
//         return prev;
//     }
//   });
// };

// function onAddListings(prev, node) {
//   // check if it is duplicate
//   // console.log('prev', prev.listings.edges.some(listing => listing.node.id === node.id));
//   if (prev.listings.edges.some((listing) => listing.node.id === node.id)) {
//     return prev;
//   }

//   return update(prev, {
//     listings: {
//       $set: [...prev.listings, node],
//     },
//   });
// }

// const onDeleteListings = (prev, id) => {
//   const index = prev.listings.edges.findIndex((x) => x.node.id === id);

//   // ignore if not found
//   if (index < 0) {
//     return prev;
//   }

//   return update(prev, {
//     listings: {
//       totalCount: {
//         $set: prev.listings.totalCount - 1,
//       },
//       edges: {
//         $splice: [[index, 1]],
//       },
//     },
//   });
// };

// const withListingsDeleting = (Component) =>
//   graphql(DELETE_LISTING, {
//     props: ({ mutate }) => ({
//       deleteListing: (id) => {
//         mutate({
//           variables: { id },
//           optimisticResponse: {
//             __typename: "Mutation",
//             deleteListing: {
//               id: id,
//               __typename: "Listing",
//             },
//           },

//           update: (cache, { data: { deleteListing } }) => {
//             // Get previous listings from cache
//             const prevListings = cache.readQuery({
//               query: LISTINGS_QUERY,
//               variables: {
//                 limit,
//                 after: 0,
//               },
//             });

//             const newListListings = onDeleteListing(
//               prevListings,
//               deleteListing.id
//             );

//             // Write listings to cache
//             cache.writeQuery({
//               query: LISTINGS_QUERY,
//               variables: {
//                 limit,
//                 after: 0,
//               },
//               data: {
//                 listings: {
//                   ...newListListings.listings,
//                   __typename: "Listings",
//                 },
//               },
//             });
//           },
//         });
//         message.warning("Listing deleted.");
//       },
//     }),
//   })(Component);

// const withAddListing = (Component) =>
//   graphql(ADD_LISTING, {
//     props: ({ ownProps: { history }, mutate }) => ({
//       addListing: async (values) => {
//         console.log("addlisting", values);
//         message.destroy();
//         message.loading("Please wait...", 0);
//         try {
//           await mutate({
//             variables: {
//               input: values,
//             },
//             optimisticResponse: {
//               __typename: "Mutation",
//               addListing: {
//                 __typename: "Listing",
//                 ...values,
//               },
//             },
//           });

//           message.destroy();
//           message.success("Listing added.");
//           history.push("/listing_catalogue");
//         } catch (e) {
//           message.destroy();
//           message.error("Couldn't perform the action");
//           console.error(e);
//         }
//       },
//     }),
//   })(Component);

const withCategory = (Component) =>
  graphql(CATEGORY_QUERY, {
    options: (props) => {
      let id = 0;
      if (props.match) {
        id = props.match.params.id;
      } else if (props.navigation) {
        id = props.navigation.state.params.id;
      }
      return {
        variables: { id: Number(id) },
      };
    },
    props({ data: { loading, category } }) {
      const categoryPayload = category ? { category } : {};
      return {
        loading,
        ...categoryPayload,
      };
    },
  })(Component);

const withEditCategory = (Component) =>
  graphql(EDIT_CATEGORY, {
    props: ({
      ownProps: {
        history,
        navigation,
        // currentUser: { role },
      },
      mutate,
    }) => ({
      editCategory: async (values) => {
        message.destroy();
        message.loading("Please wait...", 0);
        try {
          // const input = removeTypename(values);

          await mutate({
            variables: {
              input: values,
            },
          });
          message.destroy();
          message.success("Changes Saved.");
        } catch (e) {
          message.destroy();
          message.error("Couldn't perform the action");
          console.error(e);
        }
      },
    }),
  })(Component);

export {
  withCurrentUser,
  withCategories,
  withCategory,
  // withAddListing,
  withEditCategory,
  // withListingsDeleting,
  // updateListingsState,
};

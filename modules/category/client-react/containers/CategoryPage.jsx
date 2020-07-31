import React from "react";
import { graphql } from "react-apollo";
import {Spin as Loader} from 'antd';
import { compose } from "@gqlapp/core-common";
import { translate } from "@gqlapp/i18n-client-react";
import { PageLayout } from '@gqlapp/look-client-react';

import CATEGORY_QUERY from "../graphql/CategoryQuery.graphql";
import CategoryPageView from "../components/CategoryPageView";
const CategoryPage = (props) => {
    console.log("category page", props);
    return (
        <PageLayout>
            {props.loading ? <Loader /> : (<CategoryPageView />)}
        </PageLayout>
    );
};

export default compose(
    graphql(CATEGORY_QUERY, {
        options: (props) => {
            let id = 0;
            if (props.match) {
                const { sscid, scid, cid } = props.match.params;
                console.log("match", props.match);
                id = sscid || scid || cid;
                // id = props.match.params.id;
            } else if (props.navigation) {
                const { sscid, scid, cid } = props.navigation.state.params;
                id = sscid || scid || cid;
            }
            console.log("category query tame", id);
            return {
                variables: { id: Number(id) },
            };
        },
        props({ data: { loading, category } }) {
            return {
                loading,
                category,
            };
        },
    }),
    translate("category")
)(CategoryPage);

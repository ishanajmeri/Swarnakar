import React from "react";
import { Row, Col } from "antd";

import { PageLayout } from "@gqlapp/look-client-react";
import { translate, TranslateFunction } from "@gqlapp/i18n-client-react";
import StaticPageComponent from "../components/StaticPageComponent";

class Pages extends React.Component {
  render() {
    return (
      <PageLayout type="home">
        <StaticPageComponent title={"Privacy Policy"} />
        <div style={{ padding: "30px" }}>
          <Row gutter={24} type="flex" justify="space-around" align="middle">
            <Col md={12} xs={24}>
              <p style={{fontSize:'30px'}}>
                The personal details shared by you is secured and are perfectly
                safe. The shared details are only used to ship your orders.
                And to serve you better. Thanks We further welcome your
                suggestions over it.
              </p>
            </Col>
            <Col md={12} xs={24}>
              <img
                src="https://rashiratanjaipur.net/media/wysiwyg/Banner/Private01.jpg"
                width="100%"
                alt=""
              />
            </Col>
          </Row>
        </div>
      </PageLayout>
    );
  }
}

export default translate("pages")(Pages);

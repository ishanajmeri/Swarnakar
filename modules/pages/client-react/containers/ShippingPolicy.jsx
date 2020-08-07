import React from "react";
import { Typography, Row, Col } from "antd";

import { PageLayout } from "@gqlapp/look-client-react";
import { translate, TranslateFunction } from "@gqlapp/i18n-client-react";
import StaticPageComponent from "../components/StaticPageComponent";

const { Title, Paragraph, Text } = Typography;

class Pages extends React.Component {
  render() {
    return (
      <PageLayout type="home">
        <StaticPageComponent title={"Shipping Policy"} />
        <div style={{ padding: "30px" }}>
          <Row gutter={24} type="flex" justify="space-around" align="middle">
            <Col md={12} xs={24}>
              <Paragraph>
                Please mention your proper full address with pin code and two
                contact numbers ( compulsory ) while placing your order.
              </Paragraph>
              <Paragraph>
                Your order will be dispatched within 48 working hours ,
                excluding if any further procedure like some particular
                certificate demanded or time to craft any ornament as per your
                order. That extra time will be mentioned to you at the time of
                order being placed.
              </Paragraph>
              <Paragraph>
                We send your orders through selected and verified courier
                companies, which in general deliver product within 2 to 5
                working days ( excluding national holidays ).
              </Paragraph>
              <Paragraph>
                The Parcel containing order is carefully packed in a safe and
                secure waterproof packaging with vacuum seal.
              </Paragraph>
              <Paragraph>
                As soon as we dispatch your order, you will receive its
                confirmation slip by email, message or wats app, and you will
                get its live tracking link also. Customers will also receive the
                image of the packed parcel.
              </Paragraph>
              <Paragraph>
                We offer free shipping on all Domestic orders above Rs 2000. For
                international orders, courier charges and delivery time will be
                mentioned at time of order placed  ( as every country has its
                own custom rules ). Goods will be delivered to you safely in
                assured time.
              </Paragraph>
              <Paragraph>
                Any losses during the transit before delivery will be borne by
                the  insurance company. For any more query, feel free to contact
                us at +91 9588845793 ( whats app ).
              </Paragraph>
            </Col>
            <Col md={12} xs={24}>
              <img
                src="https://rashiratanjaipur.net/media/wysiwyg/Banner/Domestic-01.jpg"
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

import React from "react";
import Helmet from "react-helmet";
import { Typography, Row, Col, Collapse } from "antd";

import { TranslateFunction } from "@gqlapp/i18n-client-react";
import {
  PageLayout,
  Card,
  CardTitle,
  Icon,
  Divider,
} from "@gqlapp/look-client-react";
import settings from "@gqlapp/config";

import GemsRecommendationForm from "./GemsRecommendationForm";
import { GemsRecommendationForm as IGemsRecommendationForm } from "../types";

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`;

const customPanelStyle = {
  background: "#f7f7f7",
  borderRadius: 4,
  marginBottom: 24,
  border: 0,
  overflow: "hidden",
};

interface GemsRecommendationViewProps {
  t: TranslateFunction;
  onSubmit: (values: IGemsRecommendationForm) => void;
}

const GemsRecommendationView = (props: GemsRecommendationViewProps) => {
  const { t } = props;
  const renderContent = () => (
    <Card style={{ width: "100%" }}>
      <GemsRecommendationForm {...props} />
    </Card>
  );
  return (
    <PageLayout>
      <Helmet
        title={`${settings.app.name} - ${"Gems Recommendation"}`}
        meta={[
          {
            name: "description",
            content: `${settings.app.name} - ${t("meta")}`,
          },
        ]}
      />
      <Title level={3} style={{ textAlign: "center" }}>
        GEMSTONE RECOMMENDATION BY DATE OF BIRTH & KUNDALI, GEMSTONE ASTROLOGY
      </Title>
      <Divider />
      <Row gutter={24}>
        <Col md={12} xs={24}>
          <Title level={4} style={{ textAlign: "center" }}>
            GEM RECOMMENDATION TOOL
          </Title>
          <Text style={{ textAlign: "center" }}>
            An Intelligently-designed Tool for Quick & Accurate Astrological Gem
            Recommendation
          </Text>
          <Divider />

          {renderContent()}
        </Col>
        <Col md={12} xs={24}>
          <Title level={4} style={{ textAlign: "center" }}>
            WHY WEAR GEMSTONES?
          </Title>
          <Text style={{ textAlign: "center" }}>
            Do astrological gemstones really work? Watch this video to get your
            answer?
          </Text>
          <Divider />

          <iframe
            width="100%"
            height="450px"
            src="https://www.youtube.com/embed/ryJGkVRjlRQ"
            frameborder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </Col>
      </Row>

      <Divider />
      <Collapse
      // accordion
        bordered={false}
        defaultActiveKey={["1"]}
        // expandIcon={({ isActive }) => (
        //   <Icon type="caret-right" rotate={isActive ? 90 : 0} />
        // )}
      >
        <Panel
          header="What Gemstone should I wear?"
          key="1"
          style={customPanelStyle}
        >
          <p>
            Gemstones should always be worn according to auspicious grah
            (Planet) as per your kundali (birth- chart). It is believed that the
            planetary alignment at the time of birth, affects our entire life
            and all aspects of it. So it is important that we wear only those
            gemstones which suit us. Use this Gemstone Recommendation tool to
            find out your lucky gemstone (as per your birth chart).
          </p>
        </Panel>
        <Panel
          header="Will I get the correct gemstone recommendation information from here?"
          key="2"
          style={customPanelStyle}
        >
          <p>
            Yes, you will definitely get the correct information using this
            tool. We believe in giving 100% satisfaction to our customers, so if
            you have any further doubts, please fill the contact us form,
            requesting Pundit ji to call you back when he is free.
          </p>
        </Panel>
        <Panel
          header="What Gem should I wear for resolving my marriage problem?"
          key="3"
          style={customPanelStyle}
        >
          <p>
            Mars and Venus are the planets that play a big role in anything
            related to arrange marriage, love marriage and spouse issues. If
            both planets are at a good position in your Horoscope then it means
            that there will not be any problem in the marriage but if they are
            at some wrong position or with some unfavourable planet in your
            kundli then they can create many issues in your love or arrange
            marriage.
          </p>
          <p>
            The exact gemstone can only be suggested after studying your birth
            chart. We analyze your Kundli for auspicious and inauspicious Yog
            too, which affect your Horoscope a lot. Wearing a gemstone will
            surely resolve these problems.
          </p>
        </Panel>
        <Panel
          header="What can I do for betterment of my career?"
          key="4"
          style={customPanelStyle}
        >
          <p>
            It is said that Jupiter is responsible for education and Mercury is
            responsible for the Sharp Brain. Analysis of planetary combination
            and strength of houses according to the Kundli is very important
            before commenting anything about anyone’s career. The positions of
            planet in the 2nd and 5th houses are related to education. The
            ruling planet which is most auspicious in your Kundli for the
            betterment of your career is used to decide the best gem for you.
          </p>
        </Panel>
        <Panel
          header="Which stone should I consider wearing for my Wealth Problems?"
          key="5"
          style={customPanelStyle}
        >
          <p>
            According to the planetary positions in 2nd and 11th house of your
            kundli and the study of overall kundli, we can recommend the best
            gem for you. If any auspicious Yog is present in your kundli then
            wearing a gem can multiply its effect and help in gaining maximum
            from that auspicious yog. However, if any inauspicious Yog is
            present then we can help you in neutralizing its effect with the
            help of gem.
          </p>
        </Panel>
      </Collapse>
    </PageLayout>
  );
};

export default GemsRecommendationView;

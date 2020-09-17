import React from 'react';
import { Typography, Row, Col } from 'antd';

import { PageLayout } from '@gqlapp/look-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import StaticPageComponent from '../components/StaticPageComponent';

const { Title, Paragraph, Text } = Typography;

class Pages extends React.Component {
  render() {
    return (
      <PageLayout type="home">
        <StaticPageComponent title={'Gemstone authenticity certificate'} />
        <div style={{ padding: '30px' }}>
          <Row gutter={24} type="flex" justify="space-around" align="middle">
            <Col md={12} xs={24}>
              <Col>
                <Paragraph>We on “GemsPremium.com” only prefer to sell original genuine gemstones . </Paragraph>
              </Col>
              <Col>
                <Paragraph>
                  For gemstone’s authenticity you can select various options of gemstones testing laboratories .
                </Paragraph>
              </Col>
              <Col md={12} xs={24}>
                <Paragraph>
                  For gemstone’s authenticity you can select various options of gemstones testing laboratories .
                </Paragraph>
              </Col>
              <Col md={12} xs={24}>
                :-1200 rs per stone and 4 to 5 working days <br />
                :- 1600 rs per stone for urgent certificate within 2 working days
              </Col>
              <Col md={12} xs={24}>
                <br />
                <Paragraph>For International Labs ( having branches in india )</Paragraph>
              </Col>
              <Col md={12} xs={24}>
                <br />
                :- Rs 4000 and above and minimum 15 working days
              </Col>
            </Col>
            <Col md={12} xs={24}>
              <img src="https://rashiratanjaipur.net/media/wysiwyg/Banner/Domestic-01.jpg" width="100%" alt="" />
            </Col>
          </Row>
        </div>
        <StaticPageComponent title={'Expenses information'} />
        <div style={{ padding: '30px' }}>
          <Row gutter={24} type="flex" justify="space-around" align="middle">
            <Col md={12} xs={24}>
              <img src="https://rashiratanjaipur.net/media/wysiwyg/Banner/Domestic-01.jpg" width="100%" alt="" />
            </Col>
            <Col md={12} xs={24}>
              <Paragraph>
                <div align="center">
                  For product purchased above Rs 2,000 Gems Premium will pay for courier and insurance charges.
                  <br />
                  <br /> For return and exchange goods , courier and insurance charges will be paid by customer.
                  <br />
                  <br /> For particular certification extra charges will be paid by the customer.
                </div>
              </Paragraph>
            </Col>
          </Row>
        </div>
      </PageLayout>
    );
  }
}

export default translate('pages')(Pages);

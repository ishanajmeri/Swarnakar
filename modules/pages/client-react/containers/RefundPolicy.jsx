import React from 'react';
import { Row, Col } from 'antd';
import { PageLayout } from '@gqlapp/look-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import StaticPageComponent from '../components/StaticPageComponent';

class Pages extends React.Component {
  render() {
    return (
      <PageLayout type="home">
        <StaticPageComponent title={'Refund Policy'}>
          <div style={{ padding: '30px' }}>
            <Row gutter={24} type="flex" justify="space-around" align="middle">
              <Col md={12} xs={24}>
                <p style={{ fontSize: '20px' }}>
                  Your satisfaction is our motto. If you are unsatisfied with your purchase, you can easily exchange or
                  return the product. Just leave a text message on wats app number 9588845793 . Mention the order
                  number, your name and address. We will guide you with best possibilities, within 2 working days. In
                  general we do 10% less with exchange goods and 20% less refund in return goods. Courier &
                  certification expenses can’t be refunded. Courier expenses will be borne by the customer. We will send
                  you the refund amount by RTGS/NEFT on same day as we receive the product back, after matching the
                  stone with its certificate. Thanks
                </p>
              </Col>
              <Col md={12} xs={24}>
                <img src="https://rashiratanjaipur.net/media/wysiwyg/Banner/Refund01.jpg" width="100%" alt="" />
              </Col>
            </Row>
          </div>
        </StaticPageComponent>
      </PageLayout>
    );
  }
}

export default translate('pages')(Pages);

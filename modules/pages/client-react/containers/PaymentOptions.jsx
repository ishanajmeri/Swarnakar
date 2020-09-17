import React from 'react';
import { Typography, List } from 'antd';
import { PageLayout, Divider } from '@gqlapp/look-client-react';
import { translate, TranslateFunction } from '@gqlapp/i18n-client-react';
import StaticPageComponent from '../components/StaticPageComponent';

const { Title, Paragraph, Text } = Typography;

class Pages extends React.Component {
  render() {
    return (
      <PageLayout type="home">
        <StaticPageComponent title={'Payment Options'} />
        <div style={{ padding: '30px' }}>
          <List
            header={<Title>Easy to use payment methods.</Title>}
            bordered
            dataSource={[
              'PayPal',
              'Razor pay',
              'All Credit and Debit Cards ( both domestic and international )',
              'Net Banking',
              'Phone pay , google pay and other payment apps',
              'Rtgs and Neft',
              'Cash on delivery available for orders below Rs 10,000 ( for selected pin codes )'
            ]}
            renderItem={(item, key) => (
              <List.Item>
                <Title level={4}>
                  <Text>{key + 1}.</Text> {item}
                </Title>
              </List.Item>
            )}
          />
          <Divider />
          <Title level={3}> For any further query please contact +91 9588845793.</Title>
          <Divider />
          {/* <Title level={3}> Bank Details:</Title>
          <Paragraph>Shyam Gems A/c No. 676005501432</Paragraph>
          <Paragraph>IFSC Code - ICIC0006760</Paragraph>
          <Paragraph>Bank - ICICI Bank</Paragraph>
          <Paragraph>Branch - Johari Bazar, Jaipur</Paragraph> */}
        </div>
      </PageLayout>
    );
  }
}

export default translate('pages')(Pages);

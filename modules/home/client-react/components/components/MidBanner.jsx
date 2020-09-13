import React from 'react';
import { Button, Icon, Card, Row, Col } from '@gqlapp/look-client-react';
import QueueAnim from 'rc-queue-anim';
// import { } from 'antd';

import TweenOne, { TweenOneGroup } from 'rc-tween-one';
import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';

import { isImg } from './utils';

const Banner00DataSource = {
  wrapper: { className: 'midBanner' },
  textWrapper: { className: 'midBanner-text-wrapper' },
  title: {
    className: 'midBanner-title',
    children: 'https://res.cloudinary.com/www-lenshood-in/image/upload/v1580223483/nodejs-starterkit/untitled_4.svg'
  },
  content: {
    className: 'midBanner-content',
    children: 'An All JavaScript Solution For Your App Needs'
  },
  button: { className: 'midBanner-button', children: 'Learn More' }
};

const dataSourceT = [
  {
    image: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600008181/edgenus/edddkh7cywjcr7pfueyo.png',
    content:
      'We export, manufacture and sell loose gem at both wholesale and retail prices. Our collection includes authentic gemstones in different cuts, size and grade'
  },
  {
    image: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600008196/edgenus/lkzmwisqfqzdwvlsj8hn.png',
    content:
      "As per ancient Indian scriptures Rudraksha is evolved from the eyes of Lord Shiva hence it's also called Tear of Shiva."
  },
  {
    image: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600008209/edgenus/hs7jodhu9ubxqfkb3lhq.png',
    content:
      'We are a big saller of puja items. We assured a best quality of puja items. Our puja items are available in different size, weights, shapes with 100% customer satisfaction.'
  },
  {
    image: 'https://res.cloudinary.com/dpvrqxttb/image/upload/v1600008101/edgenus/tw2ubdhvket05xx7aez8.png',
    content:
      'We are a big saller of puja items. We assured a best quality of puja items. Our puja items are available in different size, weights, shapes with 100% customer satisfaction.'
  }
];

class Banner extends React.PureComponent {
  render() {
    const { ...currentProps } = this.props;
    const dataSource = Banner00DataSource;
    delete currentProps.isMobile;
    return (
      <div style={{ background: 'white' }}>
        {/* <div {...currentProps} {...dataSource.wrapper}>
          <QueueAnim key="QueueAnim" type={['bottom', 'top']} delay={200} {...dataSource.textWrapper}>
            <h2
              key="title"
              style={{ fontSize: '32px', textAlign: 'center', color: 'white', marginTop: '-20px', marginBottom: '0' }}
            >
              Exclusive Jewellery
            </h2>
            <div name="content" className="content-underline" style={{ marginBottom: '20px' }}>
              <div align="center">
                <div key="line" className="title-line-wrapper" align="left">
                  <div
                    className="title-line midBanner-title-line"
                    // style={{ transform: "translateX(-64px)" }}
                  />
                </div>
              </div>
            </div>
            <h5 key="title1" style={{ fontSize: '15px', textAlign: 'center', color: 'white', marginTop: '-10px' }}>
              “From Astrological Jewellery to Precious Jewellery - coloured gemstones add colour and sparkle to our
              work”
            </h5>
            <br />
            <h3 key="title1" style={{ fontSize: '25px', textAlign: 'center', color: 'white' }}>
              Beautiful Handcrafted Jewellery for your Gemstones!
            </h3>
            <h4 key="title1" style={{ fontSize: '15px', textAlign: 'center', color: 'white' }}>
              “Have a customized design in mind that you like? We specialize in handcrafted jewellery and CAD jewellery
              made with gemstones and solitaires. Chat with our helpful sales agents today to see your jewellery idea
              take shape.”
            </h4>
          </QueueAnim>
        </div> */}
        <div
          style={{
            height: 'fit-content',
            minHeight: '400px',
            width: '100%',
            margin: '100px auto 0',
            maxWidth: '1200px',
            padding: '0 24px'
          }}
        >
          <OverPack>
            <TweenOneGroup
              component={Row}
              componentProps={{ gutter: 30 }}
              key="ul"
              enter={{
                y: '+=30',
                opacity: 0,
                type: 'from',
                ease: 'easeInOutQuad'
              }}
              leave={{ y: '+=30', opacity: 0, ease: 'easeInOutQuad' }}
              {...dataSource.block}
            >
              {dataSourceT.map((item, key) => (
                <Col md={6} xs={24} key={key}>
                  <Card
                    className="zoomInsm"
                    style={{ border: '0', background: 'transparent', marginBottom: '20px' }}
                    cover={<img src={item.image} height="280px" width="260px" alt="img" />}
                  >
                    {/* <p>{item.content}</p> */}
                    {/* {key == 1 && <br />} */}
                    {/* <br /> */}
                    <div align="center">
                      <Button icon="eye" type="primary" style={{ marginTop: '20px' }} block>
                        View More
                      </Button>
                    </div>
                  </Card>
                </Col>
              ))}
            </TweenOneGroup>
          </OverPack>
        </div>
      </div>
    );
  }
}
export default Banner;

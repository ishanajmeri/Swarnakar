import React from 'react';
import QueueAnim from 'rc-queue-anim';
import TweenOne from 'rc-tween-one';
import { Row, Col } from 'antd';
import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';

const Feature20DataSource = {
  wrapper: { className: 'home-page-wrapper current-content2-wrapper' },
  OverPack: { className: 'home-page current-content2', playScale: 0.3 },
  imgWrapper: { className: 'current-content2-img', md: 10, xs: 24 },
  img: {
    children: 'https://zos.alipayobjects.com/rmsportal/tvQTfCupGUFKSfQ.png'
  },
  textWrapper: { className: 'current-content2-text', md: 14, xs: 24 },
  title: { className: 'current-content2-title', children: 'WELCOME TO RASHI RATAN JAIPUR' },
  content1:{
    className: "content-underline",
    children: (
      <div align="left">
        <div key="line" className="title-line-wrapper" align="left">
          <div
            className="title-line"
          // style={{ transform: "translateX(-64px)" }}
          />
        </div>
      </div>
    ),
  },
  content: {
    className: 'current-content2-content',
    children1:
      'Rashi Ratan Jaipur is a well-renounced gemstone trader, established to offer high-quality gems to jewellers, retailers and collectors in India and across the globe. Our company has been an integral part of the Rajasthan’s gem industry for several years. We have successfully served a number of clients with high satisfaction. The immense level of experience in the business gives us more expertise over the other gemstone providers. We have continued the legacy of providing superior quality of gems since the establishment started. Our experts have industry insight into the latest research and development to provide you will the best products.',
      children2:'Our skilled craftsmen are well experienced and passionately handle their job. They are aware of all the up and coming techniques which give us the benefit of practising new methods. In the past few years, our gemstone endeavour has grown significantly. To meet the high demand of gemstone we deliver them in bulk. If you are looking for wholesale birthstone prices in India, this is the right place for you. We send all our gems to the gemmologists for spotting the authentic stones. Our gemstones experts present you will pure stone with high clarity.',
      children3: 'Gems maintain their authenticity from the mythological time period till today. At Rashiratan Jaipur an array of gems are available in their natural shade (without any synthesis). Due to the astrological importance these stone can be used as a remedy to the weak points in the birth chart. They are laso believed to have therapeutic effects.',
      children4: 'Buy Rashi Ratan online from our store where you are offered with a huge range containing gems in different shades, size and shape. Although we are a gemstone dealer from Rajasthan since our brand is providing delivery not only in India but all around the globe. We serve as the best source for the gemstone retailer, designer, jewellery manufactures for purchasing the best stones.'
  }
};

function Content2(props) {
  const { ...tagProps } = props;
  const { isMobile } = tagProps;
  const dataSource = Feature20DataSource;
  delete tagProps.isMobile;
  const animType = {
    queue: isMobile ? 'bottom' : 'left',
    one: isMobile
      ? {
          scaleY: '+=0.3',
          opacity: 0,
          type: 'from',
          ease: 'easeOutQuad'
        }
      : {
          x: '+=30',
          opacity: 0,
          type: 'from',
          ease: 'easeOutQuad'
        }
  };
  const img = (
    <TweenOne
      key="img"
      animation={animType.one}
      resetStyle
      {...dataSource.imgWrapper}
      component={Col}
      componentProps={{
        md: dataSource.imgWrapper.md,
        xs: dataSource.imgWrapper.xs
      }}
    >
      <span {...dataSource.img}>
        <img src={dataSource.img.children} width="100%" alt="img" />
      </span>
    </TweenOne>
  );
  return (
    <div {...tagProps} {...dataSource.wrapper}>
      {/* <OverPack {...dataSource.OverPack} component={Row}>
        {isMobile && img}
        <QueueAnim
          type={animType.queue}
          key="text"
          leaveReverse
          ease={['easeOutCubic', 'easeInCubic']}
          {...dataSource.textWrapper}
          component={Col}
          componentProps={{
            md: dataSource.textWrapper.md,
            xs: dataSource.textWrapper.xs
          }}
        > */}
        <Row {...dataSource.OverPack}>
          <Col {...dataSource.textWrapper}>
          
          <h2 key="h1" {...dataSource.title}>
            {dataSource.title.children}
          </h2 >
          <div {...dataSource.content1}>

          </div>
          <div key="p1" {...dataSource.content}>
            {dataSource.content.children1}
          </div>
          <div key="p2" {...dataSource.content}>
            {dataSource.content.children2}
          </div>
          <div key="p3" {...dataSource.content}>
            {dataSource.content.children3}
          </div>
          <div key="p4" {...dataSource.content}>
            {dataSource.content.children4}
          </div>
          </Col>
          </Row>
        {/* </QueueAnim>
        {!isMobile && img} 
      </OverPack> */}
    </div>
  );
}

export default Content2;

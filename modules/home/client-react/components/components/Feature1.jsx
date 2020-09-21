import React from 'react';
import QueueAnim from 'rc-queue-anim';
import TweenOne from 'rc-tween-one';
import { Row, Col, Button } from '@gqlapp/look-client-react';
import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';

const Feature10DataSource = {
  wrapper: { className: 'home-page-wrapper current-content1-wrapper' },
  OverPack: { className: 'home-page current-content1', playScale: 0.3 },
  imgWrapper: { className: 'current-content1-img', md: 11, xs: 24 },
  img1: {
    children: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359407/Gemstonr_Reccomendation_iftyzo.png',
    className: 'current-content1-img-wrapper'
  },
  img2: {
    children: 'https://res.cloudinary.com/gemspremium/image/upload/v1600359428/months_gemstone_ot5omx.png',
    className: 'current-content1-img-wrapper'
  },
  textWrapper: { className: 'current-content1-text', md: 14, xs: 24 },
  title: { className: 'current-content1-title', children: '企业资源管理' },
  content: {
    className: 'current-content1-content',
    children:
      '云资源集中编排、弹性伸缩、持续发布和部署，高可用及容灾。云资源集中编排、弹性伸缩、持续发布和部署，高可用及容灾。云资源集中编排、弹性伸缩、持续发布和部署，高可用及容灾。'
  }
};

function Content1(props) {
  const { ...tagProps } = props;
  const { isMobile } = tagProps;
  const dataSource = Feature10DataSource;
  delete tagProps.isMobile;
  const animType = {
    queue: isMobile ? 'bottom' : 'right',
    one: isMobile
      ? {
          scaleY: '+=0.3',
          opacity: 0,
          type: 'from',
          ease: 'easeOutQuad'
        }
      : {
          x: '-=30',
          opacity: 0,
          type: 'from',
          ease: 'easeOutQuad'
        },
    two: isMobile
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
  return (
    <>
      <div {...tagProps} {...dataSource.wrapper} style={{ backgroundColor: '#f7f7f7' }}>
        <OverPack {...dataSource.OverPack} component={Row}>
          <TweenOne
            key="img"
            animation={animType.one}
            resetStyle
            {...dataSource.imgWrapper}
            component={Col}
            componentProps={{
              md: dataSource.imgWrapper.md,
              xs: dataSource.imgWrapper.xs,
              style: { padding: 0, overflow: 'hidden' }
            }}
          >
            <div className={dataSource.img1.className}>
              <h3 className="current-content1-right-circle" style={{ marginRight: '10px' }}>
                <br />
                <div align="center">Gem</div>
                <div align="center">Recommendations!</div>
                <div
                  align="center"
                  style={{
                    fontSize: '10px',
                    marginTop: '10px',
                    fontWeight: 'normal'
                  }}
                >
                  WHAT GEMSTONE SHOULD YOU WEAR?
                </div>
                <div align="center" style={{ marginTop: '20px', marginLeft: '30px', width: '150px' }}>
                  <Button
                    className="current-content1-img-left-button"
                    style={{ background: 'rgba(0, 0, 0, 0.7)', color: 'white' }}
                    block
                    type="primary"
                    align="center"
                    href="/gems-recommendation"
                  >
                    View Detail
                  </Button>
                </div>
              </h3>
              <img className="current-content1-images" src={dataSource.img1.children} height="100%" alt="img" />
            </div>
          </TweenOne>
          <Col xs={0} md={2}></Col>
          <TweenOne
            key="img"
            animation={animType.two}
            resetStyle
            {...dataSource.imgWrapper}
            component={Col}
            componentProps={{
              md: dataSource.imgWrapper.md,
              xs: dataSource.imgWrapper.xs,
              style: { padding: 0, overflow: 'hidden' }
            }}
          >
            <div className={dataSource.img1.className}>
              <div className="current-content1-right-circle" style={{ marginRight: '10px' }}>
                <h3
                  style={{
                    textAlign: 'center',
                    fontSize: '20px',
                    marginTop: '40px',
                    fontWeight: 'bold'
                  }}
                >
                  <br />
                  Month&apos;s Gemstone
                </h3>
                {/* <h5 style={{ textAlign: 'center' }}>BUY GEMSTONES WITH</h5>
                <h5 style={{ textAlign: 'center' }}>FLAT DISCOUNT</h5> */}
                <div style={{ textAlign: 'center' }}>
                  <Button
                    href="/daily-deal"
                    style={{
                      background: 'rgba(0, 0, 0, 0.7)',
                      margin: '15px auto',
                      color: 'white'
                    }}
                    type="primary"
                    align="center"
                  >
                    Get It Now
                  </Button>
                </div>
              </div>
              <img
                className="current-content1-images"
                src={dataSource.img2.children}
                height="365px"
                width="100%"
                alt="img"
              />
            </div>
          </TweenOne>
          {/* <QueueAnim
          key="text"
          type={animType.queue}
          leaveReverse
          ease={['easeOutQuad', 'easeInQuad']}
          {...dataSource.textWrapper}
          component={Col}
          componentProps={{
            md: dataSource.textWrapper.md,
            xs: dataSource.textWrapper.xs
          }}
        >
          <h2 key="h1" {...dataSource.title}>
            {dataSource.title.children}
          </h2>
          <div key="p" {...dataSource.content}>
            {dataSource.content.children}
          </div>
        </QueueAnim> */}
        </OverPack>
      </div>
      <br />
      <br />
      <br />
    </>
  );
}

export default Content1;

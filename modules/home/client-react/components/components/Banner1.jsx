import React from 'react';
import { Row, Col, Button, Icon } from 'antd';
import QueueAnim from 'rc-queue-anim';
import TweenOne, { TweenOneGroup } from 'rc-tween-one';
import BannerAnim, { Element } from 'rc-banner-anim';
import { isImg } from './utils';
import { SlickCarousel } from '@gqlapp/look-client-react';
import 'rc-banner-anim/assets/index.css';
import styled from 'styled-components';

const { BgElement } = Element;

const Img = styled.div`
  height: calc((100vw / 1300) * 440);
  background-image: ${props => props.image && `url(${props.image})`};
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
`;

const Banner10DataSource = {
  wrapper: { className: 'current-banner1' },
  BannerAnim: {
    children: [
      {
        name: 'elem0',
        BannerElement: { className: 'banner-user-elem' },
        textWrapper: { className: 'current-banner1-text-wrapper' },
        bg: {
          className: 'bg bg0',
          image: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems.jpg'
        },
        title: {
          className: 'current-banner1-title',
          children: 'https://zos.alipayobjects.com/rmsportal/HqnZZjBjWRbjyMr.png'
        },
        content: {
          className: 'current-banner1-content',
          children: '一个高效的页面动画解决方案'
        },
        button: { className: 'current-banner1-button', children: 'Learn More' }
      },
      {
        name: 'elem1',
        BannerElement: { className: 'banner-user-elem' },
        textWrapper: { className: 'current-banner1-text-wrapper' },
        bg: {
          className: 'bg bg1',
          link: true,
          image: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/pmkkgems_jewellery-compressor.jpg'
        },
        title: {
          className: 'current-banner1-title',
          children: 'https://zos.alipayobjects.com/rmsportal/HqnZZjBjWRbjyMr.png'
        },
        content: {
          className: 'current-banner1-content',
          children: '一个高效的页面动画解决方案'
        },
        button: { className: 'current-banner1-button', children: 'Learn More' }
      },
      {
        name: 'elem2',
        BannerElement: { className: 'banner-user-elem' },
        textWrapper: { className: 'current-banner1-text-wrapper' },
        bg: {
          className: 'bg bg2',
          image: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/Gemstone_recommendation-_PMKK_GEMS.jpg',
          link: true
        },
        title: {
          className: 'current-banner1-title',
          children: 'https://zos.alipayobjects.com/rmsportal/HqnZZjBjWRbjyMr.png'
        },
        content: {
          className: 'current-banner1-content',
          children: '一个高效的页面动画解决方案'
        },
        button: { className: 'current-banner1-button', children: 'Learn More' }
      },
      {
        name: 'elem2',
        BannerElement: { className: 'banner-user-elem' },
        textWrapper: { className: 'current-banner1-text-wrapper' },
        bg: {
          className: 'bg bg3',
          image: 'https://rashiratanjaipur.net/media/wysiwyg/savan_banner.jpg'
        },
        title: {
          className: 'current-banner1-title',
          children: 'https://zos.alipayobjects.com/rmsportal/HqnZZjBjWRbjyMr.png'
        },
        content: {
          className: 'current-banner1-content',
          children: '一个高效的页面动画解决方案'
        },
        button: { className: 'current-banner1-button', children: 'Learn More' }
      },
      {
        name: 'elem2',
        BannerElement: { className: 'banner-user-elem' },
        textWrapper: { className: 'current-banner1-text-wrapper' },
        bg: {
          className: 'bg bg4',
          image: 'https://rashiratanjaipur.net/media/wysiwyg/Banner/banner_-_pmkkgems.jpg'
        },
        title: {
          className: 'current-banner1-title',
          children: 'https://zos.alipayobjects.com/rmsportal/HqnZZjBjWRbjyMr.png'
        },
        content: {
          className: 'current-banner1-content',
          children: '一个高效的页面动画解决方案'
        },
        button: { className: 'current-banner1-button', children: 'Learn More' }
      }
    ]
  }
};

const ItemComponent = props => {
  return (
    <div style={{ width: '100vw', margin: '5px' }}>
      <img src={props.item.bg.image} alt="" width="100%" />
    </div>
  );
};

class Banner extends React.PureComponent {
  render() {
    const { ...props } = this.props;
    const Banner10DataSource = {
      wrapper: { className: 'current-banner1' },
      BannerAnim: {
        children:
          props.data &&
          props.data.map((d, indx) => {
            return {
              name: `elem${indx}`,
              BannerElement: { className: 'banner-user-elem' },
              textWrapper: { className: 'current-banner1-text-wrapper' },
              bg: {
                className: `bg bg${indx}`,
                image: d.imageUrl,
                link: d.link
              },
              title: {
                className: 'current-banner1-title',
                children: 'https://zos.alipayobjects.com/rmsportal/HqnZZjBjWRbjyMr.png'
              },
              content: {
                className: 'current-banner1-content',
                children: '一个高效的页面动画解决方案'
              },
              button: { className: 'current-banner1-button', children: 'Learn More' }
            };
          })
      }
    };
    const dataSource = Banner10DataSource;
    delete props.isMobile;
    const childrenToRender = dataSource.BannerAnim.children.map((item, i) => {
      const elem = item.BannerElement;
      const elemClassName = elem.className;
      delete elem.className;
      const { bg, textWrapper, title, content, button } = item;
      return (
        <Element key={i.toString()} {...elem} prefixCls={elemClassName}>
          <BgElement key="bg" className={bg.className} style={{ height: 'fit-content' }}>
            {bg.link ? (
              <a href={bg.link}>
                <Img image={bg.image}>
                  <Row>
                    <Col span={24}></Col>
                  </Row>
                </Img>
              </a>
            ) : (
              <Img image={bg.image}>
                <Row>
                  <Col span={24}></Col>
                </Row>
                {/* <img src={bg.image} alt="" style={{ height: '100%', width: '100%', objectFit: 'fill' }} /> */}
              </Img>
            )}
          </BgElement>
          {/* <QueueAnim type={['bottom', 'top']} delay={200} key="text" {...textWrapper}>
            <div key="logo" {...title}>
              {typeof title.children === 'string' && title.children.match(isImg) ? (
                <img src={title.children} width="100%" alt="img" />
              ) : (
                title.children
              )}
            </div>
            <div key="content" {...content}>
              {content.children}
            </div>
            <Button ghost key="button" {...button}>
              {button.children}
            </Button>
          </QueueAnim> */}
        </Element>
      );
    });
    const itemLength = dataSource.BannerAnim.children.length;
    const carouselSettings = itemLength => {
      return {
        // className: "slider variable-width",
        // centerMode: true,
        className: '',
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true,

        arrows: false,
        dots: true,
        appendDots: dots => (
          <div
            style={{
              backgroundColor: 'transparent',
              borderRadius: '10px',
              padding: '10px'
            }}
          >
            <ul style={{}}> {dots} </ul>
          </div>
        ),
        customPaging: i => (
          <div
            className="banner-custom-dots"
            style={{
              margin: '0 5px',
              height: '10px',
              width: '10px',
              border: '0',
              background: 'white',
              borderRadius: '50%'
            }}
          ></div>
        )
      };
    };
    return (
      <div {...props} {...dataSource.wrapper}>
        <TweenOneGroup key="bannerGroup" enter={{ opacity: 0, type: 'from' }} leave={{ opacity: 0 }} component="">
          <div className="current-banner1-wrapper" key="wrapper">
            <BannerAnim autoPlay={false} key="BannerAnim" type="across" {...dataSource.BannerAnim}>
              {childrenToRender}
            </BannerAnim>
            {/* <SlickCarousel
            Compo={ItemComponent}
            settings={carouselSettings(itemLength)}
            data={dataSource.BannerAnim.children}
            height={'fit-content'}
            // node={true}
            componentStyle={{ width: '100%' }}
          /> */}
          </div>
        </TweenOneGroup>
        {/* <TweenOne
          animation={{
            y: '-=20',
            yoyo: true,
            repeat: -1,
            duration: 1000
          }}
          className="current-banner1-icon"
          style={{ bottom: 40 }}
          key="icon"
        >
          <Icon type="down" />
        </TweenOne> */}
      </div>
    );
  }
}

export default Banner;

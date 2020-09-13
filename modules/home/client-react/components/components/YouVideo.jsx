import React from 'react';
import { Row, Col, SlickCarousel, Button } from '@gqlapp/look-client-react';
import { getChildrenToRender } from './utils';

const Content50DataSource = {
  wrapper: { className: 'home-page-wrapper yvideo-content5-wrapper' },
  page: { className: 'home-page yvideo-content5' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      {
        name: 'title',
        children: 'Welcome To Gems Premium Family',
        className: 'title-h1 yvideo-content5-title'
      },
      {
        name: 'content',
        className: 'content-underline',
        children: (
          <div align="center">
            <div key="line" className="title-line-wrapper" align="left">
              <div
                className="title-line"
                // style={{ transform: "translateX(-64px)" }}
              />
            </div>
          </div>
        )
      }
    ]
  },
  block: {
    className: 'yvideo-content5-img-wrapper',
    gutter: 16,
    children: {
      name: 'block0',
      className: 'block',
      md: 12,
      xs: 24,
      children: {
        wrapper: { className: 'yvideo-content5-block-content' },
        img: {
          children: 'https://www.youtube.com/embed/RcZATf3Lmb0'
        },
        content: { children: 'Ant Design' }
      }
    }
  }
};

const ItemComponent = props => {
  return (
    <div style={props.componentStyle}>
      <iframe
        width="100%"
        height="500"
        src={Content50DataSource.block.children.children.img.children}
        frameBorder="0"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

class YouVideo extends React.PureComponent {
  render() {
    const { ...props } = this.props;
    const dataSource = Content50DataSource;
    delete props.isMobile;
    const itemLength = dataSource.block.children.length;
    const carouselSettings = () => {
      return {
        className: 'slider variable-width',
        // centerMode: true,
        autoplay: false,
        easing: 1000,
        infinite: true,
        speed: 500,
        dots: false,
        swipeToSlide: true,
        slidesToShow: 2,
        slidesToScroll: 1,

        arrows: false,
        responsive: [
          {
            breakpoint: 1440,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1
            }
          }
        ]
      };
    };
    return (
      <div {...props} {...dataSource.wrapper} style={{ backgroundColor: '#f7f7f7' }}>
        <div {...dataSource.page}>
          <div key="title" {...dataSource.titleWrapper}>
            {dataSource.titleWrapper.children.map(getChildrenToRender)}
          </div>
          <div className={`content-template ${props.className}`} {...dataSource.OverPack}>
            <Row key="ul" {...dataSource.block}>
              <div key="ghh" className="current-youtube-wrapper" key="wrapper">
                {/* <BannerAnim key="BannerAnim" {...dataSource.BannerAnim}>
              {childrenToRender}
            </BannerAnim> */}
                <Col span={24}>
                  <ItemComponent componentStyle={{ margin: '0 10px' }} />
                  {/* <SlickCarousel
                    Compo={ItemComponent}
                    settings={carouselSettings(itemLength)}
                    data={dataSource.block.children}
                    height={'fit-content'}
                    // node={true}
                  /> */}
                </Col>
                {/* <Col span={24}>
                  <br />
                  <div align="center" style={{ marginTop: "50px" }}>
                    <Button type="primary" icon='eye'>View More</Button>
                  </div>
                </Col> */}
              </div>
            </Row>
          </div>
        </div>
      </div>
    );
  }
}

export default YouVideo;

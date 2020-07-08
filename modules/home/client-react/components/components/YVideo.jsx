import React from "react";
import { Row, Col, SlickCarousel } from "@gqlapp/look-client-react";
import { TweenOneGroup } from "rc-tween-one";
import OverPack from "rc-scroll-anim/lib/ScrollOverPack";
import { getChildrenToRender } from "./utils";
import { Button } from "@gqlapp/look-client-react";

const Content50DataSource = {
  wrapper: { className: "home-page-wrapper yvideo-content5-wrapper" },
  page: { className: "home-page yvideo-content5" },
  OverPack: { playScale: 0.3, className: "" },
  titleWrapper: {
    className: "title-wrapper",
    children: [
      {
        name: "title",
        children: "Videos Of Rashi Ratan Jaipur",
        className: "title-h1",
      },
    ],
  },
  block: {
    className: "yvideo-content5-img-wrapper",
    gutter: 16,
    children: [
      {
        name: "block0",
        className: "block",
        md: 12,
        xs: 24,
        children: {
          wrapper: { className: "yvideo-content5-block-content" },
          img: {
            children: "https://www.youtube.com/embed/RcZATf3Lmb0",
          },
          content: { children: "Ant Design" },
        },
      },
      {
        name: "block1",
        className: "block",
        md: 12,
        xs: 24,
        children: {
          wrapper: { className: "yvideo-content5-block-content" },
          img: {
            children: "https://www.youtube.com/embed/RcZATf3Lmb0",
          },
          content: { children: "Ant Motion" },
        },
      },
      {
        name: "block2",
        className: "block",
        md: 12,
        xs: 24,
        children: {
          wrapper: { className: "yvideo-content5-block-content" },
          img: {
            children: "https://www.youtube.com/embed/RcZATf3Lmb0",
          },
          content: { children: "Ant Design" },
        },
      },
      {
        name: "block3",
        className: "block",
        md: 12,
        xs: 24,
        children: {
          wrapper: { className: "yvideo-content5-block-content" },
          img: {
            children: "https://www.youtube.com/embed/RcZATf3Lmb0",
          },
          content: { children: "Ant Motion" },
        },
      },
    ],
  },
};

const ItemComponent = (props) => {
  return (
    <div style={props.componentStyle}>
      <iframe
        width="100%"
        height="300"
        src={props.item.children.img.children}
        frameborder="0"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
  );
};

class Content5 extends React.PureComponent {
  render() {
    const { ...props } = this.props;
    const dataSource = Content50DataSource;
    delete props.isMobile;
    const itemLength = dataSource.block.children.length;
    const carouselSettings = (itemLength) => {
      return {
        className: "slider variable-width",
        // centerMode: true,
        autoplay: false,
        easing: 1000,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        swipeToSlide: true,

        arrows: false,
        dots: true,
      };
    };
    return (
      <div {...props} {...dataSource.wrapper}>
        <div {...dataSource.page}>
          <div key="title" {...dataSource.titleWrapper}>
            {dataSource.titleWrapper.children.map(getChildrenToRender)}
          </div>
          <OverPack
            className={`content-template ${props.className}`}
            {...dataSource.OverPack}
          >
            <TweenOneGroup
              component={Row}
              key="ul"
              enter={{
                y: "+=30",
                opacity: 0,
                type: "from",
                ease: "easeInOutQuad",
              }}
              leave={{ y: "+=30", opacity: 0, ease: "easeInOutQuad" }}
              {...dataSource.block}
            >
              <div key="ghh" className="current-banner1-wrapper" key="wrapper">
                {/* <BannerAnim key="BannerAnim" {...dataSource.BannerAnim}>
              {childrenToRender}
            </BannerAnim> */}
                <SlickCarousel
                  Compo={ItemComponent}
                  settings={carouselSettings(itemLength)}
                  data={dataSource.block.children}
                  height={"fit-content"}
                  // node={true}
                  componentStyle={{ margin: "0 10px" }}
                />
              </div>
            </TweenOneGroup>
          </OverPack>
          <br />
          <div align="center">
            <Button type="primary">View More</Button>
          </div>
        </div>
      </div>
    );
  }
}

export default Content5;

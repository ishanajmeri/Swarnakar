import React from "react";
import { Row, Col } from "antd";
import { TweenOneGroup } from "rc-tween-one";
import OverPack from "rc-scroll-anim/lib/ScrollOverPack";
import { getChildrenToRender } from "./utils";

const Content120DataSource = {
  wrapper: { className: "home-page-wrapper whyUs-wrapper" },
  page: { className: "home-page whyUs" },
  OverPack: { playScale: 0.3, className: "" },
  titleWrapper: {
    className: "title-wrapper",
    children: [
      // {
      //   name: 'image',
      //   children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg',
      //   className: 'title-image'
      // },
      { name: "title", children: "Why Us", className: "title-h1 whyUs-title" },
      {
        name: "content",
        className: "content-underline",
        children: (
          <div align="center">
            <div key="line" className="title-line-wrapper" align="left">
              <div
                className="title-line"
              // style={{ transform: "translateX(-64px)" }}
              />
            </div>
          </div>
        ),
      },
    ],
  },
  block: {
    className: "img-wrapper",
    children: [
      {
        name: "block0",
        className: "block",
        md: 4,
        xs: 24,
        children: {
          wrapper: { className: "block-content" },
          img: {
            children:
              "https://rashiratanjaipur.net/media/wysiwyg/demo/whyus-icon1.png",
          },
          content: {
            text: "LAB CERTIFIED",
          },
        },
      },
      {
        name: "block1",
        className: "block",
        md: 4,
        xs: 24,
        children: {
          wrapper: { className: "block-content" },
          img: {
            children:
              "https://rashiratanjaipur.net/media/wysiwyg/demo/whyus-icon3.png",
          },
          content: {
            text: "WORLDWIDE SHIPPING",
          },
        },
      },
      {
        name: "block2",
        className: "block",
        md: 4,
        xs: 24,
        children: {
          wrapper: { className: "block-content" },
          img: {
            children:
              "https://rashiratanjaipur.net/media/wysiwyg/demo/whyus-icon2.png",
          },
          content: {
            text: "HUGE VARIETY",
          },
        },
      },
      {
        name: "block3",
        className: "block",
        md: 4,
        xs: 24,
        children: {
          wrapper: { className: "block-content" },
          img: {
            children:
              "https://rashiratanjaipur.net/media/wysiwyg/carparking_icon.png",
          },
          content: {
            text: "PARKING FACILITY",
          },
        },
      },
      {
        name: "block4",
        className: "block",
        md: 4,
        xs: 24,
        children: {
          wrapper: { className: "block-content" },
          img: {
            children:
              "https://rashiratanjaipur.net/media/wysiwyg/demo/whyus-icon5.png",
          },
          content: {
            text: "TRANSPARENT PRICING",
          },
        },
      },
      {
        name: "block5",
        className: "block",
        md: 4,
        xs: 24,
        children: {
          wrapper: { className: "block-content" },
          img: {
            children:
              "https://rashiratanjaipur.net/media/wysiwyg/demo/whyus-icon6.png",
          },
          content: {
            text: "10000+ HAPPY CUSTOMERS",
          },
        },
      },
    ],
  },
};

class Content12 extends React.PureComponent {
  getChildrenToRender = (data) =>
    data.map((item) => {
      return (
        <Col key={item.name} {...item}>
          <div {...item.children.wrapper} align='center' style={{width:'100%'}}>
            <span {...item.children.img}>
              <img style={{margin:'0 auto'}} src={item.children.img.children} alt="img" />
            </span>
          </div>
            <h5 style={{marginTop:'20px', fontSize:'20px', textAlign:'center'}}>{item.children.content.text}</h5>
        </Col>
      );
    });

  render() {
    const { ...props } = this.props;
    const dataSource = Content120DataSource;
    delete props.isMobile;
    const childrenToRender = this.getChildrenToRender(
      dataSource.block.children
    );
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
                ease: "easeOutQuad",
              }}
              leave={{ y: "+=30", opacity: 0, ease: "easeOutQuad" }}
              {...dataSource.block}
            >
              {childrenToRender}
            </TweenOneGroup>
          </OverPack>
        </div>
      </div>
    );
  }
}

export default Content12;

import React from 'react';
import { Row, Col, Icon } from 'antd';
import styled from 'styled-components';
import { TweenOneGroup } from 'rc-tween-one';
import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';
import { getChildrenToRender } from './utils';

import Facebook from './assets/facebook.svg';
import Twitter from './assets/twitter.svg';
import Instagram from './assets/instagram.png';
import Youtube from './assets/youtube.png';

const ICONS = [
  {
    title: 'facebook',
    icon: Facebook
  },
  {
    title: 'twitter',
    icon: Twitter
  },
  {
    title: 'instagram',
    icon: Instagram
  },
  {
    title: 'youtube',
    icon: Youtube
  }
];

const Content120DataSource = {
  wrapper: { className: 'home-page-wrapper' },
  page: { className: 'home-page' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      // {
      //   name: 'image',
      //   children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg',
      //   className: 'title-image'
      // },
      { name: 'title', children: 'Social Media', className: 'title-h1 affiliation-title' },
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
    // className: 'img-wrapper',
    children: [
      {
        name: 'block0',
        className: 'block',
        md: 6,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          div: {
            type: 'twitter',
            children: 'https://twitter.com/GemsPremium'
          }
        }
      },
      {
        name: 'block1',
        className: 'block',
        md: 6,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          div: {
            type: 'facebook',
            children: 'https://www.facebook.com/GemsPremiumcom-110814334060833'
          }
        }
      },
      {
        name: 'block2',
        className: 'block',
        md: 6,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          div: {
            type: 'instagram',
            children: 'https://www.instagram.com/gemspremium_/'
          }
        }
      },
      {
        name: 'block3',
        className: 'block',
        md: 6,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          div: {
            type: 'youtube',
            children: 'https://www.youtube.com/channel/UCmdN6W15MB9sGz_ZWht9n3Q'
          }
        }
      }
    ]
  }
};

const SAHoverStyle = styled.div`
  &:hover {
    /* background-color:#87CEEB; */
    font-size: 50px;
  }
`;

class SocialAccounts extends React.PureComponent {
  getChildrenToRender = data =>
    data.map(item => {
      return (
        <Col key={item.name} {...item}>
          {/* <div {...item.children.wrapper}> */}
          <div align="center">
            <SAHoverStyle>
              <a href={item.children.div.children} target="_blank">
                <img
                  src={ICONS.filter(i => i.title === item.children.div.type)[0].icon}
                  // style={{ fontSize: '70px' }}
                />
              </a>
            </SAHoverStyle>
          </div>
          {/* </div> */}
        </Col>
      );
    });

  render() {
    const { ...props } = this.props;
    const dataSource = Content120DataSource;
    delete props.isMobile;
    const childrenToRender = this.getChildrenToRender(dataSource.block.children);
    return (
      <div {...props} {...dataSource.wrapper}>
        <div {...dataSource.page}>
          <div key="title" {...dataSource.titleWrapper}>
            {dataSource.titleWrapper.children.map(getChildrenToRender)}
          </div>
          <div style={{ height: '50px' }}>
            <OverPack className={`content-template ${props.className}`} {...dataSource.OverPack}>
              <TweenOneGroup
                component={Row}
                key="ul"
                enter={{
                  y: '+=30',
                  opacity: 0,
                  type: 'from',
                  ease: 'easeOutQuad'
                }}
                leave={{ y: '+=30', opacity: 0, ease: 'easeOutQuad' }}
                {...dataSource.block}
              >
                {childrenToRender}
              </TweenOneGroup>
            </OverPack>
          </div>
        </div>
      </div>
    );
  }
}

export default SocialAccounts;

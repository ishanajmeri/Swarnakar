import React from 'react';
import TweenOne from 'rc-tween-one';
import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';
import QueueAnim from 'rc-queue-anim';
import { Row, Col, Button, Icon, Input } from 'antd';

const Footer10DataSource = {
  wrapper: { className: 'home-page-wrapper footer1-wrapper' },
  OverPack: { className: 'footer1', playScale: 0.2 },
  block: {
    className: 'home-page',
    gutter: 0,
    children: [
      {
        name: 'block0',
        xs: 24,
        md: 6,
        className: 'block',
        title: { children: 'QUICK LINKS' },
        childWrapper: {
          children: [
            // { href: '/', name: 'link0', children: 'Gems Premium' },
            { name: 'link1', href: '/', children: 'Home' },
            { name: 'link3', href: '/about-us', children: 'About Us' },
            { name: 'link4', href: '/contact', children: 'Contact' },
            { name: 'link5', href: '/wholesale', children: 'Wholesale' },
            { name: 'link6', href: '/wholesale', children: 'Franchise' }
          ]
        }
      },
      // {
      //   name: 'block0',
      //   xs: 24,
      //   md: 6,
      //   className: 'block',
      //   title: {
      //     className: 'logo',
      //     children:
      //       'https://res.cloudinary.com/www-lenshood-in/image/upload/v1580224348/nodejs-starterkit/untitled_5.svg'
      //   },
      //   childWrapper: {
      //     className: 'slogan',
      //     children: [
      //       {
      //         name: 'content0',
      //         children: 'An all js stater-kit for all app needs.'
      //       },
      //       {
      //         name: 'content0',
      //         children: (
      //           <h1 style={{ fontSize: '25px', color: 'white' }}>
      //             {' '}
      //             <Icon type="twitter" /> {'  '}
      //             <Icon type="github" />
      //             {'  '} <Icon type="youtube" />
      //             {'  '}
      //             <Icon type="facebook" />
      //           </h1>
      //         )
      //       }
      //     ]
      //   }
      // },
      {
        name: 'block1',
        xs: 24,
        md: 6,
        className: 'block',
        title: { children: 'Policy' },
        childWrapper: {
          children: [
            {
              name: 'link0',
              href: '/privacy-policy',
              children: 'Privacy Policy'
            },
            {
              name: 'link1',
              href: '/shipping-policy',
              children: 'Shipping Policy'
            },
            {
              name: 'link2',
              href: '/terms-of-conditions',
              children: 'Terms of Conditions'
            },
            {
              name: 'link3',
              href: '/refund-policy',
              children: 'Return/Exchange Policy'
            },
            {
              name: 'link4',
              href: '/payment-options',
              children: 'Payment Options'
            },
            {
              name: 'link5',
              href: '/certificate',
              children: 'Certificate'
            }
          ]
        }
      },
      {
        name: 'block2',
        xs: 24,
        md: 6,
        className: 'block',
        title: { children: 'My Account' },
        childWrapper: {
          children: [
            { href: '/my-account', name: 'link0', children: 'You' },
            {
              name: 'link1',
              href: '/order-history',
              children: 'Order History'
            },
            { name: 'link2', href: '/cart', children: 'Cart' }
          ]
        }
      },
      {
        name: 'block3',
        xs: 24,
        md: 6,
        className: 'block',
        title: { children: 'Contact Us' },
        childWrapper: {
          children: [
            {
              name: 'link0',
              children: 'GemsPremium Partaniyon ka Rasta, Johri Bazar, jaipur, rajasthan, india 302003.'
            },
            { name: 'link1', children: '--------------' },

            { name: 'link2', children: 'gemspremiumoffice@gmail.com' },
            { name: 'link3', children: '--------------' },
            { name: 'link4', children: '(M) +91 9588845793 ( whats app )' }
          ]
        }
      }
    ]
  },
  copyrightWrapper: { className: 'copyright-wrapper' },
  copyrightPage: { className: 'home-page' },
  copyright: {
    className: 'copyright',
    children: (
      <>
        <span>
          <a href="/">Gems Premium &copy; 2020</a>
        </span>
      </>
    )
  }
};

const isImg = /^http(s)?:\/\/([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?/;
const getChildrenToRender = (item, i) => {
  let tag = item.name.indexOf('title') === 0 ? 'h1' : 'div';
  tag = item.href ? 'a' : tag;
  let children =
    typeof item.children === 'string' && item.children.match(isImg)
      ? React.createElement('img', { src: item.children, alt: 'img' })
      : item.children;
  if (item.name.indexOf('button') === 0 && typeof item.children === 'object') {
    children = React.createElement(Button, {
      ...item.children
    });
  }
  return React.createElement(tag, { key: i.toString(), ...item }, children);
};

class Footer extends React.Component {
  static defaultProps = {
    className: 'footer1'
  };

  getLiChildren = data =>
    data.map((item, i) => {
      const { title, childWrapper, ...itemProps } = item;
      return (
        <Col key={i.toString()} {...itemProps} title={null} content={null}>
          <h2 {...title}>
            {typeof title.children === 'string' && title.children.match(isImg) ? (
              <img src={title.children} width="100%" alt="img" />
            ) : (
              title.children
            )}
          </h2>
          <div {...childWrapper}>{childWrapper.children.map(getChildrenToRender)}</div>
        </Col>
      );
    });

  render() {
    const { ...props } = this.props;
    const dataSource = Footer10DataSource;

    delete props.isMobile;
    const childrenToRender = this.getLiChildren(dataSource.block.children);
    return (
      <div {...props} {...dataSource.wrapper}>
        <OverPack {...dataSource.OverPack}>
          <QueueAnim type="bottom" key="ul" leaveReverse component={Row} {...dataSource.block}>
            {childrenToRender}
          </QueueAnim>
          <Row style={{ margin: 'auto', maxWidth: '1200px' }} className="">
            <Col xs={24} md={12} className="block" style={{ padding: '0 32px' }}>
              <Row style={{ fontSize: '25px', color: 'white' }}>
                {' '}
                <Col md={3} xs={6}>
                  <a href="https://twitter.com/GemsPremium" target="_blank">
                    <Icon type="twitter" /> {'  '}
                  </a>
                </Col>
                {/* <Col md={3} xs={6} >
                  <a href="/" target="_blank">
                    <Icon type="linkedin" />
                  </a>
                </Col>
                <Col md={3} xs={6} >
                  <a href="/" target="_blank">
                    {"  "} <Icon type="youtube" />
                  </a>
                </Col> */}
                <Col md={3} xs={6}>
                  <a href="https://www.facebook.com/GemsPremiumcom-110814334060833" target="_blank">
                    {'  '}
                    <Icon type="facebook" />
                  </a>
                </Col>
                <Col md={3} xs={6}>
                  <a href="https://www.instagram.com/gemspremium_/" target="_blank">
                    {'  '}
                    <Icon type="instagram" />
                  </a>
                </Col>
                <Col md={3} xs={6}>
                  <a href="https://www.youtube.com/channel/UCmdN6W15MB9sGz_ZWht9n3Q" target="_blank">
                    {'  '}
                    <Icon type="youtube" />
                  </a>
                </Col>
                <Col md={3} xs={6}>
                  <a href="/#Location_0">
                    <img
                      src="https://res.cloudinary.com/dpvrqxttb/image/upload/v1594545516/nodejs-starterkit/izczhjnnfnkjvxnzphwl.svg"
                      alt=""
                      height="20px"
                      width="20px"
                    />
                  </a>
                </Col>
              </Row>
            </Col>

            <Col xs={24} md={12} className="block" style={{ padding: '0 32px' }}>
              {/* <Input addonBefore="Newsletter" placeholder="email" size='large' addonAfter={<Button type='primary'>Submit</Button>} /> */}
            </Col>
          </Row>
          <TweenOne
            animation={{ y: '+=30', opacity: 0, type: 'from' }}
            key="copyright"
            {...dataSource.copyrightWrapper}
          >
            <div {...dataSource.copyrightPage}>
              <div {...dataSource.copyright}>{dataSource.copyright.children}</div>
            </div>
          </TweenOne>
        </OverPack>
      </div>
    );
  }
}

export default Footer;

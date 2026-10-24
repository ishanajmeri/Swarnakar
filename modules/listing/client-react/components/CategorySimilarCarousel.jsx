import React from 'react';
import { Row, Col, SlickCarousel, Spin, Button } from '@gqlapp/look-client-react';
import { compose } from '@gqlapp/core-common';
import { withFeaturedListings } from '@gqlapp/listing-client-react/containers/ListingOperations';
import RelatedCardComponent from '@gqlapp/listing-client-react/components/RelatedCardComponent';

const Content50DataSource = {
  wrapper: { className: 'home-page-wrapper newArrivals-wrapper' },
  page: { className: 'home-page newArrivals' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'Similar Gemstones', className: 'title-h1 newArrivals-title' },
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
      // {
      //   name: 'content',
      //   className: 'title-content',
      //   children: '在这里用一段话介绍服务的案例情况'
      // }
    ]
  },
  block: {
    className: 'newArrivals-img-wrapper',
    gutter: 16
  }
};

const ItemComponent = ({ item, key, componentStyle }) => {
  var wrapperStyle = componentStyle;
  return (
    <div key={key} style={wrapperStyle}>
      <div className="block">
        <div className="newArrivals-block-content" style={{ height: '200px', margin: '10px' }}>
          <span>
            <img src={'https://via.placeholder.com/150'} height="100%" alt="img" />
          </span>
          {/* <p style={{textAlign:'center', fontSize:'18px'}} >{item.content}</p> */}
        </div>
      </div>
    </div>
  );
};

const dataContent = [
  {
    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design'
  },
  {
    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion'
  },
  {
    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design'
  },
  {
    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion'
  },
  {
    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design'
  },
  {
    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion'
  },
  {
    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design'
  },
  {
    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion'
  }
];

const isImg = /^http(s)?:\/\/([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?/;
export const getChildrenToRender = (item, i) => {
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

class Content5 extends React.PureComponent {
  render() {
    const { listings, loadingFeaturedListing, currentUser, currentUserLoading } = this.props;
    const { ...props } = this.props;
    const dataSource = Content50DataSource;
    delete props.isMobile;
    delete props.listings;
    delete props.loadingFeaturedListing;

    // const childrenToRender = this.getChildrenToRender(dataSource.block.children);
    const itemLength = listings && listings.edges && listings.edges.length;
    const carouselSettings = itemLength => {
      return {
        className: 'slider variable-width',
        variableWidth: true,
        autoplay: true,
        easing: 1000,
        infinite: true,
        speed: 500,
        autoplaySpeed: 2000,
        slidesToShow: itemLength >= 4 ? 4 : itemLength,
        slidesToScroll: 1,
        swipeToSlide: true,

        arrows: true,
        dots: false,
        responsive: [
          {
            breakpoint: 1440,
            settings: {
              slidesToShow: itemLength >= 4 ? 4 : itemLength,
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: itemLength >= 3 ? 3 : itemLength,
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: itemLength >= 2 ? 2 : itemLength,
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
      <div {...props} {...dataSource.wrapper}>
        <div {...dataSource.page}>
          <div key="title" {...dataSource.titleWrapper}>
            {dataSource.titleWrapper.children.map(getChildrenToRender)}
          </div>
          {/* <OverPack className={`content-template ${props.className}`} {...dataSource.OverPack}>
            <TweenOneGroup
              component={Row}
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
              {childrenToRender}
            </TweenOneGroup>
          </OverPack> */}
          {(loadingFeaturedListing || currentUserLoading) && (
            <div align="center">
              <Spin />
            </div>
          )}
          {!loadingFeaturedListing &&
            !currentUserLoading &&
            (listings.edges.length !== 0 ? (
              <SlickCarousel
                Compo={RelatedCardComponent}
                settings={carouselSettings(itemLength)}
                data={listings.edges}
                height={'480px'}
                node={true}
                itemName={'listing'}
                componentProps={{ currentUser: currentUser }}
                componentStyle={{
                  margin: '0 20px 0 0',
                  width: '250px'
                }}
              />
            ) : (
              <h3 style={{ textAlign: 'center' }}>No Listings</h3>
            ))}
        </div>
      </div>
    );
  }
}

export default compose(withFeaturedListings)(Content5);

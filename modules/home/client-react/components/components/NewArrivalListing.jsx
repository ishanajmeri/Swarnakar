import React from 'react';
import { Row, Col, SlickCarousel } from '@gqlapp/look-client-react';
import { TweenOneGroup } from 'rc-tween-one';
import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';
import { getChildrenToRender } from './utils';

const Content50DataSource = {
  wrapper: { className: 'home-page-wrapper current-content5-wrapper' },
  page: { className: 'home-page current-content5' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      { name: 'title', children: 'New Arrivals Collection', className: 'title-h1' },
      // {
      //   name: 'content',
      //   className: 'title-content',
      //   children: '在这里用一段话介绍服务的案例情况'
      // }
    ]
  },
  block: {
    className: 'current-content5-img-wrapper',
    gutter: 16,

  }
};


const ItemComponent = ({item, key, componentStyle}) => {

  var wrapperStyle = componentStyle
  return (
    <div key={key} style={wrapperStyle}>
    <div  className='block' >
      <div className='current-content5-block-content' style={{ height:'200px', margin:'10px'}}>
        <span >
          <img src={'https://via.placeholder.com/150'} height="100%" alt="img" />
        </span>
        {/* <p style={{textAlign:'center', fontSize:'18px'}} >{item.content}</p> */}
      </div>
    </div>
    </div>
  );
}


const dataContent = [
  {

    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design',
  },
  {

    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion',
  },
  {

    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design',
  },
  {

    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion',
  },
  {

    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design',
  },
  {

    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion',
  },
  {

    image: 'https://t.alipayobjects.com/images/rmsweb/T11aVgXc4eXXXXXXXX.svg',
    content: 'Ant Design',
  },
  {

    image: 'https://zos.alipayobjects.com/rmsportal/faKjZtrmIbwJvVR.svg',
    content: 'Ant Motion',
  }
]


class Content5 extends React.PureComponent {


  render() {
    const { ...props } = this.props;
    const dataSource = Content50DataSource;
    delete props.isMobile;
    // const childrenToRender = this.getChildrenToRender(dataSource.block.children);
    const itemLength = dataContent.length;
    const carouselSettings = itemLength => {
      return {
        className: "slider variable-width",
        variableWidth: true,
        autoplay: false,
        easing: 1000,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        swipeToSlide: true,

        arrows: true,
        dots: false,
        responsive: [
          {
            breakpoint: 1440,
            settings: {
              slidesToShow: itemLength >= 3 ? 3 : itemLength,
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
          <SlickCarousel
            Compo={ItemComponent}
            settings={carouselSettings(itemLength)}
            data={dataContent}
            height={'235px'}
            // node={true}
            componentStyle={{ margin: '15px 20px 15px 0', width: '200px' }}
          />
        </div>
      </div>
    );
  }
}

export default Content5;

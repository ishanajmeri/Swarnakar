// import React from 'react';
// import QueueAnim from 'rc-queue-anim';
// import TweenOne, { TweenOneGroup } from 'rc-tween-one';
// import { Row, Col } from 'antd';
// import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';

// import { getChildrenToRender } from './utils';

// const Feature20DataSource = {
//   wrapper: { className: 'home-page-wrapper current-content2-wrapper' },
//   OverPack: { className: 'home-page current-content2', playScale: 0.3 },
//   imgWrapper: { className: 'current-content2-img', md: 10, xs: 24 },
//   img: {
//     children: 'https://zos.alipayobjects.com/rmsportal/tvQTfCupGUFKSfQ.png',
//   },
//   textWrapper: { className: 'current-content2-text', md: 14, xs: 24 },
//   title: { className: 'current-content2-title', children: 'WELCOME TO GEMS PREMIUM' },
//   content1: {
//     className: 'content-underline',
//     children: (
//       <div align="left">
//         <div key="line" className="title-line-wrapper" align="left">
//           <div
//             className="title-line"
//             // style={{ transform: "translateX(-64px)" }}
//           />
//         </div>
//       </div>
//     ),
//   },
//   content: {
//     className: 'current-content2-content',
//     children1:
//       'Gems Premium is a well-renounced gemstone trader, established to offer high-quality gems to jewellers, retailers and collectors in India and across the globe. Our company has been an integral part of the Rajasthan’s gem industry for several years. We have successfully served a number of clients with high satisfaction. The immense level of experience in the business gives us more expertise over the other gemstone providers. We have continued the legacy of providing superior quality of gems since the establishment started. Our experts have industry insight into the latest research and development to provide you will the best products.',
//   },

//   part2: {
//     wrapper: { className: 'home-page-wrapper whyUs-wrapper' },
//     page: { className: 'home-page whyUs' },
//     OverPack: { playScale: 0.1, className: '' },
//     titleWrapper: {
//       className: 'title-wrapper',
//       children: [
//         // {
//         //   name: 'image',
//         //   children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg',
//         //   className: 'title-image'
//         // },
//         { name: 'title', children: 'Why Us?', className: 'title-h1 current-content2-title' },
//         {
//           name: 'content',
//           className: 'content-underline',
//           children: (
//             <div align="left" style={{ marginBottom: '20px' }}>
//               <div key="line" className="title-line-wrapper" align="left">
//                 <div
//                   className="title-line"
//                   // style={{ transform: "translateX(-64px)" }}
//                 />
//               </div>
//             </div>
//           ),
//         },
//       ],
//     },
//     block: {
//       className: 'img-wrapper',
//       children: [

//       ],
//     },
//   },
// };

// const getTheseChildrenToRender = data =>
//   data.map(item => {
//     return (
//       <Col key={item.name} {...item}>
//         <div {...item.children.wrapper} align="center" style={{ width: '100%' }}>
//           <span {...item.children.img}>
//             <img style={{ margin: '5px auto', height: '100px', width: '100%' }} src={item.children.img.children} alt="img" />
//           </span>
//         </div>
//         {/* <h5 style={{ marginTop: '20px', fontSize: '20px', textAlign: 'center' }}>{item.children.content.text}</h5> */}
//       </Col>
//     );
//   });

// function Content2(props) {
//   const { ...tagProps } = props;
//   const { isMobile } = tagProps;
//   const dataSource = Feature20DataSource;
//   delete tagProps.isMobile;
//   const animType = {
//     queue: isMobile ? 'bottom' : 'left',
//     one: isMobile
//       ? {
//           scaleY: '+=0.3',
//           opacity: 0,
//           type: 'from',
//           ease: 'easeOutQuad',
//         }
//       : {
//           x: '+=30',
//           opacity: 0,
//           type: 'from',
//           ease: 'easeOutQuad',
//         },
//   };
//   const img = (
//     <TweenOne
//       key="img"
//       animation={animType.one}
//       resetStyle
//       {...dataSource.imgWrapper}
//       component={Col}
//       componentProps={{
//         md: dataSource.imgWrapper.md,
//         xs: dataSource.imgWrapper.xs,
//       }}
//     >
//       <span {...dataSource.img}>
//         <img src={dataSource.img.children} width="100%" alt="img" />
//       </span>
//     </TweenOne>
//   );
//   const childrenToRender = getTheseChildrenToRender(dataSource.part2.block.children);
//   return (
//     <div {...tagProps} {...dataSource.wrapper}>
//       {/* <OverPack {...dataSource.OverPack} component={Row}>
//         {isMobile && img}
//         <QueueAnim
//           type={animType.queue}
//           key="text"
//           leaveReverse
//           ease={['easeOutCubic', 'easeInCubic']}
//           {...dataSource.textWrapper}
//           component={Col}
//           componentProps={{
//             md: dataSource.textWrapper.md,
//             xs: dataSource.textWrapper.xs
//           }}
//         > */}
//       <Row {...dataSource.OverPack}>
//         <Col {...dataSource.textWrapper}>
//           <h2 key="h1" {...dataSource.title}>
//             {dataSource.title.children}
//           </h2>
//           <div {...dataSource.content1}></div>
//           <div key="p1" {...dataSource.content}>
//             {dataSource.content.children1}
//           </div>

//           <br />

//           <div key="title" {...dataSource.titleWrapper}>
//             {dataSource.part2.titleWrapper.children.map(getChildrenToRender)}
//           </div>
//           <OverPack className={`content-template ${props.className}`} {...dataSource.part2.OverPack}>
//             <TweenOneGroup
//               component={Row}
//               key="ul"
//               enter={{
//                 y: '+=30',
//                 opacity: 0,
//                 type: 'from',
//                 ease: 'easeOutQuad',
//               }}
//               leave={{ y: '+=30', opacity: 0, ease: 'easeOutQuad' }}
//               {...dataSource.part2.block}
//             >
//               {childrenToRender}
//             </TweenOneGroup>
//           </OverPack>
//         </Col>
//       </Row>
//       {/* </QueueAnim>
//         {!isMobile && img}
//       </OverPack> */}
//     </div>
//   );
// }

// export default Content2;

import React from 'react';
import { Row, Col } from 'antd';
import { TweenOneGroup } from 'rc-tween-one';
import OverPack from 'rc-scroll-anim/lib/ScrollOverPack';
import { getChildrenToRender } from './utils';

const Content120DataSource = {
  wrapper: { className: 'home-page-wrapper affiliation-wrapper' },
  page: { className: 'home-page affiliation' },
  OverPack: { playScale: 0.3, className: '' },
  titleWrapper: {
    className: 'title-wrapper',
    children: [
      // {
      //   name: 'image',
      //   children: 'https://gw.alipayobjects.com/zos/rmsportal/PiqyziYmvbgAudYfhuBr.svg',
      //   className: 'title-image'
      // },
      { name: 'title', children: 'Why Us?', className: 'title-h1 affiliation-title' },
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
    className: 'img-wrapper',
    children: [
      {
        name: 'block0',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600358907/1_trust-removebg-preview_zwqnb1.png'
          },
          content: {
            text: 'LAB CERTIFIED'
          }
        }
      },
      {
        name: 'block1',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600370602/imageonline-co-whitebackgroundremoved_xbwysw.png'
          },
          content: {
            text: 'WORLDWIDE SHIPPING'
          }
        }
      },
      {
        name: 'block2',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600370346/3__35000___satisfied_customers-removebg-preview_ap37tn.png'
          },
          content: {
            text: 'HUGE VARIETY'
          }
        }
      },
      {
        name: 'block3',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600359039/4_lab_certified-removebg-preview_ignmt3.png'
          },
          content: {
            text: 'PARKING FACILITY'
          }
        }
      },
      {
        name: 'block4',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600359055/5_affordable_price-removebg-preview_bmgqpi.png'
          },
          content: {
            text: 'TRANSPARENT PRICING'
          }
        }
      },
      {
        name: 'block5',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600359067/6_easy_returns-removebg-preview_ja4vji.png'
          },
          content: {
            text: '10000+ HAPPY CUSTOMERS'
          }
        }
      },
      {
        name: 'block6',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600359079/7_purchase_from_origin-removebg-preview_xnsmql.png'
          },
          content: {
            text: '10000+ HAPPY CUSTOMERS'
          }
        }
      },
      {
        name: 'block7',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600359094/8_quick_service-removebg-preview_xlss9t.png'
          },
          content: {
            text: '10000+ HAPPY CUSTOMERS'
          }
        }
      },
      {
        name: 'block8',
        className: 'block',
        md: 8,
        xs: 24,
        children: {
          wrapper: { className: 'block-content' },
          img: {
            children:
              'https://res.cloudinary.com/gemspremium/image/upload/v1600359113/9_world_wide_shipping-removebg-preview_ng409t.png'
          },
          content: {
            text: '10000+ HAPPY CUSTOMERS'
          }
        }
      }
    ]
  }
};

class Content12 extends React.PureComponent {
  getChildrenToRender = data =>
    data.map(item => {
      return (
        <Col key={item.name} {...item}>
          <div {...item.children.wrapper} style={{ height: '100%' }}>
            <span {...item.children.img}>
              <img src={item.children.img.children} alt="img" height="100%" />
            </span>
          </div>
        </Col>
      );
    });

  render() {
    const { ...props } = this.props;
    const dataSource = Content120DataSource;
    delete props.isMobile;
    const childrenToRender = this.getChildrenToRender(dataSource.block.children);
    return (
      <div {...props} {...dataSource.wrapper} style={{ backgroundColor: '#f7f7f7' }}>
        <div {...dataSource.page}>
          <div key="title" {...dataSource.titleWrapper}>
            {dataSource.titleWrapper.children.map(getChildrenToRender)}
          </div>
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
              <Row type="flex" justify="space-between" align="middle">
                {childrenToRender}
              </Row>
            </TweenOneGroup>
          </OverPack>
        </div>
      </div>
    );
  }
}

export default Content12;

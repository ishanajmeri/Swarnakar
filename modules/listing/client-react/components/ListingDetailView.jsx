import React, { Component } from "react";
import Helmet from "react-helmet";
import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import {
  Row,
  Col,
  Breadcrumb,
  Divider,
  Spin,
  Card,
  Descriptions,
  Avatar,
  Statistic,
  Carousel,
  Icon,
  Tooltip,
  Tabs,
} from "antd";
import { UrlMethod } from "@gqlapp/core-client-react";
import { translate } from "@gqlapp/i18n-client-react";
import { PageLayout, Button } from "@gqlapp/look-client-react";
import AddToCart from "@gqlapp/order-client-react/containers/AddToCart";
import BookmarkComponent from "./BookmarkComponent";
import settings from "../../../../settings";

const { TabPane } = Tabs;
const { Meta } = Card;
const BreadCrumbItem = Breadcrumb.Item;

const AVATAR =
  "https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png";

class ListingDetailView extends Component {
  constructor(props) {
    super(props);
    this.next = this.next.bind(this);
    this.previous = this.previous.bind(this);
    this.carousel = React.createRef();
  }

  renderMetaData = () => (
    <Helmet
      title={`${settings.app.name} - ${this.props.t("listingDetail.title")}`}
      meta={[
        {
          name: "description",
          content: this.props.t("listingDetail.meta"),
        },
      ]}
    />
  );

  next() {
    this.carousel.next();
  }

  previous() {
    this.carousel.prev();
  }

  prevSlide = () => {
    this.carousel.prev();
  };

  nextSlide = () => {
    this.carousel.next();
  };

  render() {
    const {
      categories,
      listing,
      loading,
      history,
      navigation,
      currentUser,
      handleBookmark,
      listingBookmarkStatus,
    } = this.props;
    const youtubeUrl = listing && listing.youtubeUrl;
    const images =
      listing &&
      listing.listingImages &&
      listing.listingImages.length !== 0 &&
      listing.listingImages;
    const user = listing && listing.user;
    const getName = () => {
      const firstName = user && user.profile && user.profile.firstName;
      const lastName = user && user && user.profile && user.profile.lastName;
      if (firstName && lastName) {
        return `${firstName} ${lastName}`;
      } else if (firstName && !lastName) {
        return firstName;
      } else {
        return "Name Not Available";
      }
    };
    const currentCategoryId =
      listing && listing.categoryItem && listing.categoryItem.categoryId;
    var currentCate;
    var currentSubCate;
    var currentSubSubCate;
    const currentCategory =
      categories &&
      categories.find((caT) => {
        if (caT && caT.id == currentCategoryId) {
          currentCate = caT;
          return caT;
        } else {
          return (
            caT &&
            caT.subCategories &&
            caT.subCategories.find((subCaT) => {
              if (subCaT && subCaT.id == currentCategoryId) {
                currentCate = caT;
                currentSubCate = subCaT;
                return subCaT;
              } else {
                return (
                  subCaT &&
                  subCaT.subCategories &&
                  subCaT.subCategories.find((subSubCat) => {
                    if (subSubCat && subSubCat.id == currentCategoryId) {
                      currentCate = caT;
                      currentSubCate = subCaT;
                      currentSubSubCate = subSubCat;
                      return subSubCat;
                    }
                  })
                );
              }
            })
          );
        }
      });
    const status = {
      customPaging: function(i) {
        return (
          <a>
            <img
              src={
                (images &&
                  images.length !== 0 &&
                  images[i] &&
                  images[i].imageUrl) ||
                "https://res.cloudinary.com/approxyma/image/upload/v1596703877/3721679-youtube_108064_ratbaa.png"
              }
              style={{ width: "30px", height: "30px", zIndex: "10" }}
            />
          </a>
        );
      },
      autoplay: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: true,

      // nextArrow: <SampleNextArrow />,
      // prevArrow: <SamplePrevArrow />
    };

    const getYoutubeUrl = (url) => {
      const newUrl = url.replace("watch?v=", "embed/");

      return newUrl;
    };
    return (
      <PageLayout>
        {this.renderMetaData()}
        {!loading && !listing && <h3>{"Listing not found!"}</h3>}
        {loading && !listing ? (
          <div align="center">
            <Spin />
          </div>
        ) : (
          listing &&
          currentCategory && (
            <>
              <Row gutter={24}>
                <Breadcrumb
                  separator=">"
                  style={{
                    marginBottom: "5px",
                  }}
                >
                  <BreadCrumbItem key="home">
                    <NavLink to="/">
                      <Icon type="home" />
                    </NavLink>
                  </BreadCrumbItem>
                  {currentCate && (
                    <BreadCrumbItem key="category">
                      <NavLink
                        to={`/category-item/${currentCate.id}/${UrlMethod(
                          currentCate.title
                        )}`}
                      >
                        {currentCate.title}
                      </NavLink>
                    </BreadCrumbItem>
                  )}
                  {currentCate && currentSubCate && (
                    <BreadCrumbItem key="sub-cateogry">
                      <NavLink
                        to={`/category-item/${currentCate.id}/${UrlMethod(
                          currentCate.title
                        )}/${currentSubCate.id}/${UrlMethod(
                          currentSubCate.title
                        )}`}
                      >
                        {currentSubCate.title}
                      </NavLink>
                    </BreadCrumbItem>
                  )}
                  {currentCate && currentSubCate && currentSubSubCate && (
                    <BreadCrumbItem key="sub-sub-category">
                      <NavLink
                        to={`/category-item/${currentCate.id}/${UrlMethod(
                          currentCate.title
                        )}/${currentSubCate.id}/${UrlMethod(
                          currentSubCate.title
                        )}/${currentSubSubCate.id}/${UrlMethod(
                          currentSubSubCate.title
                        )}`}
                      >
                        {currentSubSubCate.title}
                      </NavLink>
                    </BreadCrumbItem>
                  )}

                  <BreadCrumbItem key="listing-title">
                    {listing && listing.title}
                  </BreadCrumbItem>
                </Breadcrumb>
                <Col
                  xl={10}
                  lg={10}
                  md={13}
                  sm={24}
                  style={{ marginBottom: "30px" }}
                >
                  <div
                    style={{ height: "50vh", paddingTop: "10px" }}
                    align="center"
                  >
                    <div
                      style={{
                        height: "300px",
                        position: "relative",
                        marginBottom: "30px",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          top: "5",
                          right: "0",
                          zIndex: "100",
                        }}
                      >
                        {!(typeof listingBookmarkStatus == "undefined") && (
                          <BookmarkComponent
                            handleBookmark={() =>
                              handleBookmark(listing.id, listing.userId)
                            }
                            bookmarkStatus={
                              listingBookmarkStatus && listingBookmarkStatus
                            }
                          />
                        )}
                      </div>
                      <div
                        className="carousel-arrow carousel-arrow-left"
                        onClick={this.prevSlide}
                      >
                        <Icon type="left" className="carousel-arrow-icon" />
                      </div>
                      <Carousel
                        className="listing-detail-carousel"
                        ref={(node) => (this.carousel = node)}
                        {...status}
                      >
                        {images &&
                          images.map((item, id) => (
                            <div key={id} align="center">
                              <img
                                src={item.imageUrl}
                                style={{ height: "300px" }}
                              />
                            </div>
                          ))}
                        {youtubeUrl && (
                          <div key="video">
                            <iframe
                              width="100%"
                              height="300px"
                              src={getYoutubeUrl(youtubeUrl)}
                              frameborder="0"
                              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                              allowfullscreen
                            ></iframe>
                          </div>
                        )}
                      </Carousel>
                      <div
                        className="carousel-arrow carousel-arrow-right"
                        onClick={this.nextSlide}
                      >
                        <Icon type="right" className="carousel-arrow-icon" />
                      </div>
                    </div>
                  </div>
                  <Row>
                    <Col xl={23} lg={23} md={23} sm={23}></Col>
                    <Col xl={1} lg={1} md={1} sm={1}></Col>
                  </Row>
                  <Row>
                    {/* <Col align="right" md={12} xs={0}>
                    <AddToCart listing={listing} currentUser={currentUser} history={history} navigation={navigation} />
                  </Col> */}
                  </Row>
                </Col>
                <Col xl={14} lg={14} md={11} sm={24}>
                  <AddToCart listing={listing} />
                </Col>
              </Row>
              <Divider style={{ marginBottom: "0" }} />
              <div>
                <Tabs defaultActiveKey="1">
                  <TabPane tab="Additional Info" key="1">
                    <Descriptions
                      layout="horizontal"
                      bordered
                      column={1}
                      size="small"
                    >
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.weightInCaret && (
                          <Descriptions.Item label="Weight in Caret">
                            {listing.listingInfo.weightInCaret}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.weightInRatti && (
                          <Descriptions.Item label="Weight in Ratti">
                            {listing.listingInfo.weightInRatti}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.weightInGram && (
                          <Descriptions.Item label="Weight in Gram">
                            {listing.listingInfo.weightInGram}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.color && (
                          <Descriptions.Item label="Color">
                            {listing.listingInfo.color}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.benefits && (
                          <Descriptions.Item label="Benefits">
                            {listing.listingInfo.benefits}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.quality && (
                          <Descriptions.Item label="Quality">
                            {listing.listingInfo.quality}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.shape && (
                          <Descriptions.Item label="Shape">
                            {listing.listingInfo.shape}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.mantra && (
                          <Descriptions.Item label="Mantra">
                            {listing.listingInfo.mantra}
                          </Descriptions.Item>
                        )}
                      {listing &&
                        listing.listingInfo &&
                        listing.listingInfo.size && (
                          <Descriptions.Item label="Size">
                            {listing.listingInfo.size}
                          </Descriptions.Item>
                        )}
                      {/* {<Descriptions.Item label="Is Active">{listing.isActive}</Descriptions.Item>} */}
                    </Descriptions>
                  </TabPane>
                  <TabPane tab="Details" key="2">
                    <p> {listing.description}</p>
                  </TabPane>
                </Tabs>
              </div>
            </>
          )
        )}
      </PageLayout>
    );
  }
}

ListingDetailView.propTypes = {
  loading: PropTypes.bool.isRequired,
  listing: PropTypes.object,
  reviews: PropTypes.array,
  location: PropTypes.object.isRequired,
  t: PropTypes.func,
  onShare: PropTypes.func,
  user: PropTypes.object,
  history: PropTypes.object,
  navigation: PropTypes.object,
  currentUser: PropTypes.object,
  handleBookmark: PropTypes.func,
  listingBookmarkStatus: PropTypes.bool,
  listingBookmarkStatusLoading: PropTypes.bool,
};

export default translate("listing")(ListingDetailView);

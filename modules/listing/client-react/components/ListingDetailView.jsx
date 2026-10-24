import React, { Component } from 'react';
import Helmet from 'react-helmet';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { Row, Col, Breadcrumb, Spin, Icon } from 'antd';
import { UrlMethod } from '@gqlapp/core-client-react';
import { translate } from '@gqlapp/i18n-client-react';
import { PageLayout } from '@gqlapp/look-client-react';
import AddToCart from '@gqlapp/order-client-react/containers/AddToCart';
import BookmarkComponent from './BookmarkComponent';
import PdpGallery from './PdpGallery';
import settings from '../../../../settings';

import CategorySimilarCarousel from './CategorySimilarCarousel';

const BreadCrumbItem = Breadcrumb.Item;

const AVATAR = 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png';

class ListingDetailView extends Component {
  renderMetaData = () => (
    <Helmet
      title={`${settings.app.name} - ${this.props.t('listingDetail.title')}`}
      meta={[
        {
          name: 'description',
          content: this.props.t('listingDetail.meta')
        }
      ]}
    />
  );

  render() {
    const {
      categories,
      listing,
      loading,
      history,
      navigation,
      currentUser,
      handleBookmark,
      listingBookmarkStatus
    } = this.props;
    const youtubeUrl = listing && listing.youtubeUrl;
    const images = listing && listing.listingImages && listing.listingImages.length !== 0 && listing.listingImages;
    const user = listing && listing.user;
    const getName = () => {
      const firstName = user && user.profile && user.profile.firstName;
      const lastName = user && user && user.profile && user.profile.lastName;
      if (firstName && lastName) {
        return `${firstName} ${lastName}`;
      } else if (firstName && !lastName) {
        return firstName;
      } else {
        return 'Name Not Available';
      }
    };
    const currentCategoryId = listing && listing.categoryItem && listing.categoryItem.categoryId;
    var currentCate;
    var currentSubCate;
    var currentSubSubCate;
    const currentCategory =
      categories &&
      categories.find(caT => {
        if (caT && caT.id == currentCategoryId) {
          currentCate = caT;
          return caT;
        } else {
          return (
            caT &&
            caT.subCategories &&
            caT.subCategories.find(subCaT => {
              if (subCaT && subCaT.id == currentCategoryId) {
                currentCate = caT;
                currentSubCate = subCaT;
                return subCaT;
              } else {
                return (
                  subCaT &&
                  subCaT.subCategories &&
                  subCaT.subCategories.find(subSubCat => {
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
    const info = (listing && listing.listingInfo) || {};
    const specifications = [
      ['Stone Weight in carat', info.weightInCaret],
      ['Weight in ratti', info.weightInRatti],
      ['Metal Weight in gram', info.weightInGram],
      ['Colour', info.color],
      ['Quality', info.quality],
      ['Shape', info.shape],
      ['Stone Size', info.size],
      ['Benefits', info.benefits],
      ['Mantra', info.mantra]
    ].filter(([, value]) => value);
    return (
      <PageLayout>
        {this.renderMetaData()}
        {!loading && !listing && <h3>{'Listing not found!'}</h3>}
        {loading && !listing ? (
          <div align="center">
            <Spin />
          </div>
        ) : (
          listing &&
          currentCategory && (
            <div className="pdp">
              <Row gutter={48}>
                <Breadcrumb separator="/" className="pdp-breadcrumb">
                  <BreadCrumbItem key="home">
                    <NavLink to="/">
                      <Icon type="home" />
                    </NavLink>
                  </BreadCrumbItem>
                  {currentCate && (
                    <BreadCrumbItem key="category">
                      <NavLink to={`/category-item/${currentCate.id}/${UrlMethod(currentCate.title)}`}>
                        {currentCate.title}
                      </NavLink>
                    </BreadCrumbItem>
                  )}
                  {currentCate && currentSubCate && (
                    <BreadCrumbItem key="sub-cateogry">
                      <NavLink
                        to={`/category-item/${currentCate.id}/${UrlMethod(currentCate.title)}/${
                          currentSubCate.id
                        }/${UrlMethod(currentSubCate.title)}`}
                      >
                        {currentSubCate.title}
                      </NavLink>
                    </BreadCrumbItem>
                  )}
                  {currentCate && currentSubCate && currentSubSubCate && (
                    <BreadCrumbItem key="sub-sub-category">
                      <NavLink
                        to={`/category-item/${currentCate.id}/${UrlMethod(currentCate.title)}/${
                          currentSubCate.id
                        }/${UrlMethod(currentSubCate.title)}/${currentSubSubCate.id}/${UrlMethod(
                          currentSubSubCate.title
                        )}`}
                      >
                        {currentSubSubCate.title}
                      </NavLink>
                    </BreadCrumbItem>
                  )}

                  <BreadCrumbItem key="listing-title">{listing && listing.title}</BreadCrumbItem>
                </Breadcrumb>
                <Col lg={14} md={13} sm={24} xs={24}>
                  <PdpGallery
                    images={images}
                    youtubeUrl={youtubeUrl}
                    title={listing.title}
                    overlay={
                      !(typeof listingBookmarkStatus == 'undefined') && (
                        <BookmarkComponent
                          handleBookmark={() => handleBookmark(listing.id, listing.userId)}
                          bookmarkStatus={listingBookmarkStatus && listingBookmarkStatus}
                        />
                      )
                    }
                  />
                </Col>
                <Col lg={10} md={11} sm={24} xs={24}>
                  <div className="pdp-info">
                    <p className="pdp-info__eyebrow">{(currentSubCate || currentCate).title}</p>
                    <AddToCart listing={listing} history={history} />
                    <div className="pdp-accordion">
                      {listing.description && (
                        <details open>
                          <summary>Details</summary>
                          <p className="pdp-accordion__text">{listing.description}</p>
                        </details>
                      )}
                      {specifications.length > 0 && (
                        <details>
                          <summary>Specifications</summary>
                          <dl className="pdp-specs">
                            {specifications.map(([label, value]) => (
                              <div className="pdp-specs__row" key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                              </div>
                            ))}
                          </dl>
                        </details>
                      )}
                    </div>
                  </div>
                </Col>
              </Row>
              <div className="pdp-related">
                <CategorySimilarCarousel
                  filter={{ category: listing.categoryItem.category.title }}
                  currentUser={currentUser}
                />
              </div>
            </div>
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
  listingBookmarkStatusLoading: PropTypes.bool
};

export default translate('listing')(ListingDetailView);

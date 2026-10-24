import React from 'react';
import Helmet from 'react-helmet';
import { Spin } from 'antd';

import { PageLayout } from '@gqlapp/look-client-react';
import settings from '../../../../settings';

import Hero from './maison/Hero';
import CollectionTiles from './maison/CollectionTiles';
import ProductRail from './maison/ProductRail';
import Editorial from './maison/Editorial';
import Services from './maison/Services';
import Newsletter from './maison/Newsletter';

const EDITORIAL_SERVICES_IMAGE = 'https://loremflickr.com/1200/900/jeweller,workshop,craft?lock=610';
const EDITORIAL_APPOINTMENT_IMAGE = 'https://loremflickr.com/1200/900/jewellery,boutique,interior?lock=620';

/**
 * Home page, arranged the way a jewellery maison presents its landing page:
 * a full-bleed hero, the collections, a rail of featured creations, editorial
 * blocks, new arrivals, services and the newsletter.
 */
class HomeView extends React.Component {
  render() {
    const { homeBannersCarousel, loading } = this.props;

    return (
      <PageLayout type="home">
        <Helmet
          title={`${settings.app.name} - Home`}
          meta={[{ name: 'description', content: `${settings.app.name} - Fine jewellery, bridal and high jewellery` }]}
        />

        <div className="mn-home">
          {loading && !homeBannersCarousel ? (
            <div align="center" style={{ padding: '120px 0' }}>
              <Spin />
            </div>
          ) : (
            <Hero banners={homeBannersCarousel} />
          )}

          <CollectionTiles />

          <ProductRail
            eyebrow="Selected"
            title="Featured Creations"
            intro="Pieces the workshop is showing this season, across every collection."
            filter={{ isFeatured: true }}
            tone="sand"
          />

          <Editorial
            eyebrow="Savoir-faire"
            title="Our jewellery services"
            body="Engraving, resizing, restringing and stone-setting, carried out by the same hands that made the piece. Every creation returns to the workshop for care, for as long as you own it."
            cta="Discover our services"
            to="/listings"
            image={EDITORIAL_SERVICES_IMAGE}
          />

          <ProductRail
            eyebrow="Just arrived"
            title="New Creations"
            intro="The most recent additions to the collections."
            filter={{ isNew: true }}
          />

          <Editorial
            eyebrow="In the boutique"
            title="Book an appointment"
            body="Spend an hour with an advisor, in the boutique or by video call. Try on the collections, talk through a commission, or have a piece looked over by the workshop."
            cta="Make an appointment"
            to="/contact"
            image={EDITORIAL_APPOINTMENT_IMAGE}
            reverse
          />

          <Services />
          <Newsletter />
        </div>
      </PageLayout>
    );
  }
}

export default HomeView;

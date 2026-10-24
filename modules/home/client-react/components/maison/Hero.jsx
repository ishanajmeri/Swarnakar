import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Carousel } from 'antd';

/**
 * Full-bleed hero carousel driven by the `carousel` home banners.
 *
 * Each banner carries only a title, an image and an optional link, so the
 * supporting copy is composed here rather than stored per banner.
 */
const Hero = ({ banners }) => {
  if (!banners || banners.length === 0) {
    return null;
  }

  return (
    <section className="mn-hero">
      <Carousel autoplay autoplaySpeed={6000} effect="fade" dots>
        {banners.map(banner => (
          <div key={banner.id}>
            <div className="mn-hero__slide" style={{ backgroundImage: `url(${banner.imageUrl})` }}>
              <div className="mn-hero__scrim" />
              <div className="mn-hero__copy">
                <p className="mn-eyebrow">The Maison</p>
                <h1 className="mn-display mn-hero__title">{banner.title}</h1>
                <p className="mn-hero__sub">Hand-finished in the workshop, set with stones chosen one by one.</p>
                <Link className="mn-btn mn-btn--onImage" to={banner.link || '/listings'}>
                  Discover
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </section>
  );
};

Hero.propTypes = {
  banners: PropTypes.array
};

export default Hero;

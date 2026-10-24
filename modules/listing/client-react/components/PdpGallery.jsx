import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Product gallery: one large view of the piece with a strip of thumbnails beside
 * it. Selecting a thumbnail swaps the large view; a YouTube video, when the
 * listing has one, sits at the end of the strip.
 */
const getYoutubeEmbedUrl = url => url.replace('watch?v=', 'embed/');

const PdpGallery = ({ images, youtubeUrl, title, overlay }) => {
  const [active, setActive] = useState(0);
  const views = [
    ...(images || []).map(item => ({ type: 'image', src: item.imageUrl })),
    ...(youtubeUrl ? [{ type: 'video', src: getYoutubeEmbedUrl(youtubeUrl) }] : [])
  ];
  const current = views[active] || views[0];

  if (!current) {
    return null;
  }

  return (
    <div className="pdp-gallery">
      {views.length > 1 && (
        <ul className="pdp-gallery__thumbs">
          {views.map((view, idx) => (
            <li key={idx}>
              <button
                type="button"
                className={`pdp-gallery__thumb${idx === active ? ' is-active' : ''}`}
                onClick={() => setActive(idx)}
                aria-label={view.type === 'video' ? 'Play video' : `View image ${idx + 1}`}
              >
                {view.type === 'video' ? (
                  <span className="pdp-gallery__play" />
                ) : (
                  <img src={view.src} alt={`${title} ${idx + 1}`} />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
      <figure className="pdp-gallery__stage">
        {current.type === 'video' ? (
          <iframe
            src={current.src}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <img src={current.src} alt={title} />
        )}
        {overlay && <div className="pdp-gallery__bookmark">{overlay}</div>}
      </figure>
    </div>
  );
};

PdpGallery.propTypes = {
  images: PropTypes.array,
  youtubeUrl: PropTypes.string,
  title: PropTypes.string,
  overlay: PropTypes.node
};

export default PdpGallery;

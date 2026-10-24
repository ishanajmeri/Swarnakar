import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

/**
 * A half-image, half-copy editorial block. `reverse` puts the photograph on the
 * right so consecutive blocks alternate down the page.
 */
const Editorial = ({ eyebrow, title, body, cta, to, image, reverse }) => (
  <section className="mn-section mn-section--sand">
    <div className={`mn-editorial${reverse ? ' mn-editorial--reverse' : ''}`}>
      <div className="mn-editorial__media" style={{ backgroundImage: `url(${image})` }} />
      <div className="mn-editorial__body">
        <p className="mn-eyebrow">{eyebrow}</p>
        <h2 className="mn-display">{title}</h2>
        <p>{body}</p>
        <Link className="mn-link" to={to}>
          {cta}
        </Link>
      </div>
    </div>
  </section>
);

Editorial.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  body: PropTypes.string,
  cta: PropTypes.string,
  to: PropTypes.string,
  image: PropTypes.string,
  reverse: PropTypes.bool
};

export default Editorial;

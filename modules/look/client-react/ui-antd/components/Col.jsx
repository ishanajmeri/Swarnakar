import React from 'react';
import PropTypes from 'prop-types';
import { Col as ADCol } from 'antd';

const Col = ({ children, xs, md, ...props }) => {
  return <ADCol {...props}>{children}</ADCol>;
};

Col.propTypes = {
  children: PropTypes.node,
  xs: PropTypes.number,
  md: PropTypes.number
};

export default Col;

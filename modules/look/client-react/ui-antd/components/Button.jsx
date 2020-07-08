import React from 'react';
import PropTypes from 'prop-types';
import { Button as ADButton } from 'antd';

class Button extends React.Component {
  render() {
    const props = this.props;


    return (
      <ADButton {...props}>
        {props.children}
      </ADButton>
    );
  }
}

Button.propTypes = {
  children: PropTypes.node,
  color: PropTypes.string,
  type: PropTypes.string,
  size: PropTypes.string
};

export default Button;

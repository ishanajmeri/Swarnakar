import React from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';
import { compose } from '@gqlapp/core-common';
import { Input } from 'antd';
import { withListingsState } from './ListingOperations';

const { Search } = Input;

class SearchComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      text: ''
    };
  }

  handleChange = e => {
    // console.log(e);
    this.setState({ text: e.target.value });
  };

  componentDidUpdate(prevProps, prevState) {
    // console.log('componentDidUpdate', this.props);
    if (prevProps !== this.props) {
      this.setState({ text: this.props.filter && this.props.filter.searchText });
    }
  }

  handleSearch(e) {
    const { history } = this.props;
    // console.log('handle search', e);
    history.push(`/listing_catalogue?${e}`);
  }

  render() {
    // console.log('searchComponent ', this.props);
    return (
      <Search
        className="navbar-search"
        value={this.state.text}
        onChange={this.handleChange}
        placeholder="Search entire store here..."
        onSearch={value => this.handleSearch(value)}
        style={{ width: '100%', borderRadius: '40px' }}
      />
    );
  }
}

SearchComponent.propTypes = {
  location: PropTypes.object.isRequired,
  isMobile: PropTypes.bool
};

export default compose(withListingsState)(SearchComponent);

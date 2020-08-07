import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { List, Spin, Divider } from 'antd';
import InfiniteScroll from 'react-infinite-scroll-component';

import RelatedCardComponent from './RelatedCardComponent';

class SuggestedCardListComponent extends Component {
  constructor(props) {
    super(props);

    this.state = {
      data: this.props.listings,
      loading: false,
      hasMore: true,
    };
  }
  componentDidMount = () => {
    const listings = !this.props.loading && this.props.listings;
    !this.props.loading &&
      this.setState({
        hasMore: listings && listings.pageInfo && listings.pageInfo.hasNextPage,
        loading: false,
        data: listings,
      });
  };

  async fetchMoreData() {
    this.setState({ loading: true });
    const hasMore = this.props.listings && this.props.listings.pageInfo && this.props.listings.pageInfo.hasNextPage;
    const endCursor = this.props.listings && this.props.listings.pageInfo && this.props.listings.pageInfo.endCursor;

    if (!hasMore) {
      console.log('end reached');
      this.setState({ hasMore: false });

      return;
    } else {
      const newData = await this.props.loadData(endCursor + 1, 'add');
      this.setState({
        data: newData.listings,
        loading: false,
      });
    }
  }

  render() {
    return (
      <>
        {!this.props.loading && (
          <InfiniteScroll
            style={{ overflow: 'none' }}
            dataLength={this.props.listings && this.props.listings.totalCount}
            next={this.fetchMoreData.bind(this)}
            hasMore={this.state.hasMore}
            loader={
              <div align="center">
                <Spin />
              </div>
            }
            endMessage={
              <Divider>
                <p style={{ textAlign: 'center', marginTop: '25px' }}>
                  <b>End Of Listings</b>
                </p>
              </Divider>
            }
          >
            <List
              grid={{
                gutter: 24,
                xs: 1,
                sm: 2,
                md: 2,
                lg: 3,
                xl: 4,
                xxl: 4,
              }}
              dataSource={this.state.data && this.state.data.edges}
              renderItem={item => (
                <List.Item key={item.node.id}>
                  <RelatedCardComponent
                    onSubmit={this.props.onSubmit}
                    key={item.node.id}
                    listing={item.node}
                    history={this.props.history}
                    currentUser={this.props.currentUser}
                  />
                </List.Item>
              )}
            />
          </InfiniteScroll>
        )}
      </>
    );
  }
}

SuggestedCardListComponent.propTypes = {
  listings: PropTypes.array,
  loading: PropTypes.bool,
  currentUser: PropTypes.object,
  history: PropTypes.object,
  loadData: PropTypes.func,
};

export default SuggestedCardListComponent;

import React from 'react';
import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import CurrencyDropDownComponent from '../components/CurrencyDropDownComponent';
import { withCurrencyState, withUpdatingState } from './CurrencyOperations';

class Currency extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      values: null,
      loading: true,
      error: null
    };
  }

  componentDidMount() {
    fetch('https://api.exchangeratesapi.io/latest?base=INR')
      .then(res => res.json())
      .then(
        result => {
          this.setState({
            values: result,
            loading: false
          });
        },
        // Note: it's important to handle errors here
        // instead of a catch() block so that we don't swallow
        // exceptions from actual bugs in components.
        error => {
          this.setState({
            loading: false,
            error
          });
        }
      );
  }
  render() {
    const { loading } = this.state;
    // console.log('stateeeeeee', this.state.values);
    return (
      !loading &&
      !this.props.loadingCurerncyState && (
        <CurrencyDropDownComponent values={this.state.values} loading={this.state.loading} {...this.props} />
      )
    );
  }
}

export default compose(withCurrencyState, withUpdatingState)(translate('currency')(Currency));

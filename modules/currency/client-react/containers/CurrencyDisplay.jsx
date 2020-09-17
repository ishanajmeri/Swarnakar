import React from 'react';
import { Statistic } from 'antd';
import { compose } from '@gqlapp/core-common';
import { translate } from '@gqlapp/i18n-client-react';
import { withCurrencyState } from './CurrencyOperations';

const symbols = {
  INR: <>&#8377;</>,
  USD: '$',
  GBP: <>&#163;</>,
  AUD: '$',
  EUR: <>&#8364;</>,
  RUB: <>&#8381;</>
};

const currencyDisplayComponent = props => {
  const { value, input, valueStyle, currency, style } = props;

  const displayAmount = input * value;
  const currentCurrency = symbols[`${currency}`];
  return (
    <Statistic
      style={style}
      title=""
      precision={2}
      valueStyle={valueStyle}
      value={displayAmount}
      prefix={currentCurrency}
      suffix={'/-'}
      style={{ display: 'inline' }}
    />
  );
};

export default compose(withCurrencyState)(translate('currency')(currencyDisplayComponent));

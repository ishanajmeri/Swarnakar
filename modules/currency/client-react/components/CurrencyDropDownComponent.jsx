import React from 'react';
import { Menu } from 'antd';
import { DropDown } from '@gqlapp/look-client-react';
import { CurrencyTable } from '@gqlapp/currency-common';

const MenuItem = Menu.Item;

const CurrencyDropDownComponent = props => {
  // console.log('currency dropdown', CurrencyTable);
  const { currency, value, onStateChange } = props;

  const handleClick = e => {
    const { values } = props;
    const currentValue = (values && values.rates && values.rates[`${e.key}`]) || 1;
    // console.log(currentValue);
    onStateChange({ currency: e.key, value: currentValue });
  };
  return (
    <DropDown content={<>{currency}</>} style={{ position: 'absolute', top: 0, left: 0 }}>
      <Menu onClick={e => handleClick(e)}>
        <MenuItem key={CurrencyTable.INR}>&#8377; {CurrencyTable.INR}</MenuItem>
        <MenuItem key={CurrencyTable.GBP}>&#163; {CurrencyTable.GBP}</MenuItem>
        <MenuItem key={CurrencyTable.USD}>$ {CurrencyTable.USD}</MenuItem>
        <MenuItem key={CurrencyTable.AUD}>$ {CurrencyTable.AUD}</MenuItem>
        <MenuItem key={CurrencyTable.EUR}>&#8364; {CurrencyTable.EUR}</MenuItem>
        <MenuItem key={CurrencyTable.RUB}>&#8381; {CurrencyTable.RUB}</MenuItem>
      </Menu>
    </DropDown>
  );
};

export default CurrencyDropDownComponent;

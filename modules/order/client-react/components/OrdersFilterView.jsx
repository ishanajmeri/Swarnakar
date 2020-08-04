import React from 'react';
import PropTypes from 'prop-types';
import { DebounceInput } from 'react-debounce-input';
import { translate } from '@gqlapp/i18n-client-react';
import { Form, FormItem, Select, Option, Label, Input } from '@gqlapp/look-client-react';
import STATES from '../constants/order_states_cart';

const OrdersFilterView = ({
  filter: { searchText, state, username },
  onUsernameChange,
  onSearchTextChange,
  onStateChange,
  t,
}) => (
  <Form layout="inline">
    <FormItem label="Username">
      <DebounceInput
        minLength={2}
        debounceTimeout={300}
        placeholder="Username"
        element={Input}
        value={username}
        onChange={e => onUsernameChange(e.target.value)}
      />
    </FormItem>
    &nbsp;
    <FormItem label="State">
      <Select name="state" defaultValue={state} style={{ width: '100px' }} onChange={e => onStateChange(e)}>
        <Option key={1} value="">
          {/* {t('orders.list.item.state.all')} */}
          All
        </Option>
        {Object.values(STATES).map((item, i) => (
          <Option key={i + 2} value={item}>
            {/* {t(`orders.list.item.state.${item}`)} */}
            {item}
          </Option>
        ))}
        {/* <Option key={2} value="Delivered">
          {t('orders.list.item.state.delivered')}
        </Option>
        <Option key={3} value="Processing">
          {t('orders.list.item.state.processing')}
        </Option>
        <Option key={4} value="Cancelled">
          {t('orders.list.item.state.cancelled')}
        </Option> */}
      </Select>
    </FormItem>
  </Form>
);

OrdersFilterView.propTypes = {
  filter: PropTypes.object.isRequired,
  onStateChange: PropTypes.func.isRequired,
  onSearchTextChange: PropTypes.func.isRequired,
  onUsernameChange: PropTypes.func.isRequired,
  onIsActiveChange: PropTypes.func.isRequired,
  t: PropTypes.func,
};

export default translate('order')(OrdersFilterView);

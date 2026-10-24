import React from 'react';
import PropTypes from 'prop-types';
import { Form, Checkbox, Radio } from 'antd';

import { compose } from '@gqlapp/core-common';

import { withColors } from '../../containers/ListingOperations';

const FormItem = Form.Item;

/**
 * Picks which colours a listing is offered in and which one is selected by
 * default. Writes `listingColors` on the form; no colours means the piece is
 * sold as it is.
 */
const ListingColorsField = ({ colors, listingColors, setFieldValue }) => {
  const offeredByColorId = new Map(listingColors.map(item => [item.colorId, item]));

  const toggleColor = (color, offered) => {
    if (offered) {
      const isFirst = listingColors.length === 0;
      setFieldValue('listingColors', [...listingColors, { colorId: color.id, isDefault: isFirst, isActive: true }]);
    } else {
      const remaining = listingColors.filter(item => item.colorId !== color.id);
      // Keep a default while any colour is left.
      if (remaining.length && !remaining.some(item => item.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      setFieldValue('listingColors', remaining);
    }
  };

  const setDefault = colorId =>
    setFieldValue(
      'listingColors',
      listingColors.map(item => ({ ...item, isDefault: item.colorId === colorId }))
    );

  return (
    <FormItem label="Colours" help="Leave all unticked for pieces sold in one colour.">
      {(colors || []).map(color => {
        const offered = offeredByColorId.get(color.id);
        return (
          <div key={color.id} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
            <Checkbox checked={Boolean(offered)} onChange={e => toggleColor(color, e.target.checked)}>
              <span
                style={{
                  display: 'inline-block',
                  width: 14,
                  height: 14,
                  marginRight: 8,
                  borderRadius: '50%',
                  verticalAlign: 'middle',
                  background: color.hex
                }}
              />
              {color.name}
            </Checkbox>
            <Radio
              disabled={!offered}
              checked={Boolean(offered && offered.isDefault)}
              onChange={() => setDefault(color.id)}
            >
              Default
            </Radio>
          </div>
        );
      })}
    </FormItem>
  );
};

ListingColorsField.propTypes = {
  colors: PropTypes.array,
  listingColors: PropTypes.array.isRequired,
  setFieldValue: PropTypes.func.isRequired
};

export default compose(withColors)(ListingColorsField);

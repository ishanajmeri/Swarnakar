// Table column renderers are inline render props, not components.
/* eslint-disable react/display-name */
import React from 'react';
import PropTypes from 'prop-types';
import { Form, Select, Table, Checkbox, InputNumber, Radio } from 'antd';

import { compose } from '@gqlapp/core-common';

import { withSizeCharts } from '../../containers/ListingOperations';

const FormItem = Form.Item;

/**
 * Picks the size chart a listing is sized by, then which of the chart's sizes
 * it is offered in, with the surcharge and stock for each and the size shown
 * selected by default. Writes `sizeChartId` and `listingSizes` on the form.
 */
const ListingSizesField = ({ sizeCharts, sizeChartsLoading, sizeChartId, listingSizes, setFieldValue }) => {
  const chart = sizeCharts && sizeCharts.find(item => item.id === sizeChartId);
  const offeredBySizeId = new Map(listingSizes.map(item => [item.sizeId, item]));

  const changeChart = value => {
    setFieldValue('sizeChartId', value || null);
    // Sizes belong to one chart, so switching charts starts the list again.
    setFieldValue('listingSizes', []);
  };

  const toggleSize = (size, offered) => {
    if (offered) {
      const isFirst = listingSizes.length === 0;
      setFieldValue('listingSizes', [
        ...listingSizes,
        { sizeId: size.id, extraCost: 0, inventoryCount: 0, isDefault: isFirst, isActive: true }
      ]);
    } else {
      setFieldValue(
        'listingSizes',
        listingSizes.filter(item => item.sizeId !== size.id)
      );
    }
  };

  const chartSizes = (chart && chart.sizes) || [];
  const allOffered = chartSizes.length > 0 && chartSizes.every(size => offeredBySizeId.has(size.id));
  const someOffered = chartSizes.some(size => offeredBySizeId.has(size.id));

  const toggleAll = offered => {
    if (!offered) {
      setFieldValue('listingSizes', []);
      return;
    }
    // Keep the surcharge and stock already entered, and only add what is missing.
    const hasDefault = listingSizes.some(item => item.isDefault);
    const added = chartSizes
      .filter(size => !offeredBySizeId.has(size.id))
      .map(size => ({ sizeId: size.id, extraCost: 0, inventoryCount: 0, isDefault: false, isActive: true }));
    const next = [...listingSizes, ...added];
    if (!hasDefault && next.length > 0) {
      next[0] = { ...next[0], isDefault: true };
    }
    setFieldValue('listingSizes', next);
  };

  const updateSize = (sizeId, changes) =>
    setFieldValue(
      'listingSizes',
      listingSizes.map(item => (item.sizeId === sizeId ? { ...item, ...changes } : item))
    );

  const setDefault = sizeId =>
    setFieldValue(
      'listingSizes',
      listingSizes.map(item => ({ ...item, isDefault: item.sizeId === sizeId }))
    );

  const columns = [
    {
      title: (
        <Checkbox
          checked={allOffered}
          indeterminate={someOffered && !allOffered}
          onChange={e => toggleAll(e.target.checked)}
        >
          Offered
        </Checkbox>
      ),
      key: 'offered',
      render: size => (
        <Checkbox checked={offeredBySizeId.has(size.id)} onChange={e => toggleSize(size, e.target.checked)} />
      )
    },
    {
      title: 'Size',
      key: 'label',
      render: size => (
        <>
          <strong>{size.label}</strong>
          {size.description && <div style={{ color: '#8c8c8c', fontSize: 12 }}>{size.description}</div>}
        </>
      )
    },
    {
      title: 'Extra cost',
      key: 'extraCost',
      render: size => {
        const offered = offeredBySizeId.get(size.id);
        return (
          <InputNumber
            min={0}
            disabled={!offered}
            value={offered ? offered.extraCost : null}
            onChange={value => updateSize(size.id, { extraCost: value || 0 })}
          />
        );
      }
    },
    {
      title: 'Stock',
      key: 'inventoryCount',
      render: size => {
        const offered = offeredBySizeId.get(size.id);
        return (
          <InputNumber
            min={0}
            precision={0}
            disabled={!offered}
            value={offered ? offered.inventoryCount : null}
            onChange={value => updateSize(size.id, { inventoryCount: value || 0 })}
          />
        );
      }
    },
    {
      title: 'Default',
      key: 'isDefault',
      render: size => {
        const offered = offeredBySizeId.get(size.id);
        return (
          <Radio
            disabled={!offered}
            checked={Boolean(offered && offered.isDefault)}
            onChange={() => setDefault(size.id)}
          />
        );
      }
    }
  ];

  return (
    <>
      <FormItem label="Size chart" help="Leave as one size for pieces that are not sized, such as earrings.">
        <Select loading={sizeChartsLoading} value={sizeChartId || 0} onChange={changeChart} style={{ width: '100%' }}>
          <Select.Option value={0}>One size</Select.Option>
          {(sizeCharts || []).map(item => (
            <Select.Option key={item.id} value={item.id}>
              {`${item.title} (${item.unit})`}
            </Select.Option>
          ))}
        </Select>
      </FormItem>
      {chart && (
        <Table
          size="small"
          rowKey="id"
          pagination={false}
          columns={columns}
          dataSource={chart.sizes}
          scroll={{ y: 320 }}
        />
      )}
    </>
  );
};

ListingSizesField.propTypes = {
  sizeCharts: PropTypes.array,
  sizeChartsLoading: PropTypes.bool,
  sizeChartId: PropTypes.number,
  listingSizes: PropTypes.array.isRequired,
  setFieldValue: PropTypes.func.isRequired
};

export default compose(withSizeCharts)(ListingSizesField);

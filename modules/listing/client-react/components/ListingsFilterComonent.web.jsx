import React from "react";
import PropTypes from "prop-types";
import { DebounceInput } from "react-debounce-input";
import { Slider, Divider, Button } from "antd";
import { translate } from "@gqlapp/i18n-client-react";
import {
  Form,
  FormItem,
  Select,
  Option,
  Label,
  Input,
} from "@gqlapp/look-client-react";
import FilterCategoryTreeSelect from "./form-component/FilterCategoryTreeSelect";
import WeightFilterComponent from "./form-component/WeightFilterComponent";
import SliderControlled from './form-component/FIlterSliderControlledComponent';
const ListingsFilterComponent = (props) => {

  console.log("listings filter component", props);
  const {
    filter: {
      searchText,
      lowerCost,
      upperCost,
      isActive,
      category,
      weightCategory,
      lowerWeight,
      upperWeight,
    },
    onIsActiveChange,
    onOrderBy,
    onSearchTextChange,
    onLowerCostChange,
    onUpperCostChange,
    categories,
    onCategoryChange,
    onWeightChange,
    onFiltersRemove,
    listings,
  } = props;
  const rangeValues = listings && listings.rangeValues;
  const handleChangeSlider = (e) => {
      onLowerCostChange(e[0]);
      onUpperCostChange(e[1]);
      console.log(e);
    
  };

  const handleFiltersRemove = () => {
    const filter = {
      searchText: "",
      category: "",
      lowerCost: 0,
      upperCost: 0,
      isActive: false,
      weightCategory: "",
      lowerWeight: 0,
      upperWeight: 0,
    };
    onFiltersRemove(filter);
  };

  const minCostRangeValues = Math.round(rangeValues && rangeValues.minCost);
  const maxCostRangeValues = Math.round(rangeValues && rangeValues.maxCost);
  var costMarks = {
    [`${minCostRangeValues}`]: minCostRangeValues,
    [`${maxCostRangeValues}`]: maxCostRangeValues,
  };
  return (
    <>
      <Form layout="inline">
        <FormItem label={"search"}>
          <DebounceInput
            minLength={2}
            debounceTimeout={300}
            placeholder={"search"}
            element={Input}
            value={searchText}
            onChange={(e) => onSearchTextChange(e.target.value)}
          />
        </FormItem>
        &nbsp;
        <FormItem>
          <Label>
            <Input
              type="checkbox"
              defaultChecked={isActive}
              checked={isActive}
              onChange={() => onIsActiveChange(!isActive)}
            />
            Is Active
          </Label>
        </FormItem>
        <FormItem>
          <FilterCategoryTreeSelect
            value={category}
            label="Category"
            categories={categories}
            onCategoryChange={onCategoryChange}
          />
        </FormItem>
        <FormItem>
          <Button type='primary' onClick={handleFiltersRemove}>Reset Filters</Button>
        </FormItem>
        <Divider />
        <div style={{ display: "block" }}>
          <WeightFilterComponent
            filterValue={{
              weightCategory: weightCategory,
              lowerWeight: lowerWeight,
              upperWeight: upperWeight,
            }}
            onWeightChange={onWeightChange}
            rangeValues={rangeValues}
          />
        </div>
        <Divider />
        <div style={{ display: "block" }}>
          <h5 style={{ fontSize: "" }}>Cost Filter</h5>
          <SliderControlled
            style={{
              width: "100%",
              background: "white",
            }}
            max={Math.round(rangeValues && rangeValues.maxCost + 1)}
            min={Math.floor(rangeValues && rangeValues.minCost)}
            marks={costMarks}
            range
            value={[lowerCost, upperCost]}
            // value={[lowerCost, upperCost]}
            // disabled={false}
            handleSliderChange={(e) => handleChangeSlider(e)}
          />
        </div>
      </Form>
    </>
  );
};

ListingsFilterComponent.propTypes = {
  filter: PropTypes.object.isRequired,
  onSearchTextChange: PropTypes.func.isRequired,
  onRoleChange: PropTypes.func.isRequired,
  onIsActiveChange: PropTypes.func.isRequired,
  t: PropTypes.func,
};

export default translate("user")(ListingsFilterComponent);

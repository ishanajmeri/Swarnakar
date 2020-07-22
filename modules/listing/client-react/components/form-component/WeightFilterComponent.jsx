import React from "react";
import { Select, Row, Col, Slider } from "antd";
import { WeightTableColumn } from "@gqlapp/listing-common";
const { Option } = Select;

export default class WeightCategoryFilter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { filterValue: props.filterValue };
  }

  onDropDownChange = (value) => {
    var filterValue = this.state.filterValue;
    filterValue.weightCategory = value;
    console.log(value);
    this.setState({ filterValue });
  };

  handleChangeSlider = (e) => {
    const { onWeightChange } = this.props;
    const { weightCategory } =
       this.state.filterValue;
    setTimeout(function() {
      onWeightChange(weightCategory, e[0], e[1]);
      console.log(e, weightCategory);
    }, 500);
  };

  render() {
    console.log("weight filter", this.state.filterValue.weightCategory);
    const rangeValues = this.props.rangeValues;
    const getWeight = (type) => {
      const weightCat =
        this.state.filterValue && this.state.filterValue.weightCategory;
      if (weightCat === WeightTableColumn.CARET) {
        return type === "min"
          ? Math.floor((rangeValues && rangeValues.minWeightCaret) || 0)
          : Math.round((rangeValues && rangeValues.maxWeightCaret + 1) || 0);
      } else if (weightCat === WeightTableColumn.GRAM) {
        return type === "min"
          ? Math.floor((rangeValues && rangeValues.minWeightGram) || 0)
          : Math.round((rangeValues && rangeValues.maxWeightGram + 1) || 0);
      } else if (weightCat === WeightTableColumn.RATTI) {
        return type === "min"
          ? Math.floor((rangeValues && rangeValues.minWeightRatti) || 0)
          : Math.round((rangeValues && rangeValues.maxWeightRatti + 1) || 0);
      }
    };
    const minWeightRangeValues = getWeight("min");
    const maxWeightRangeValues = getWeight("");
    var costMarks = {
      [`${minWeightRangeValues}`]: minWeightRangeValues,
      [`${maxWeightRangeValues}`]: maxWeightRangeValues,
    };

    const { lowerWeight, upperWeight, weightCategory } = this.state.filterValue;
    return (
      <>
        <div>
          <h5 style={{ fontSize: "14px" }}>Weight type:</h5>
          <Select
            defaultValue=""
            style={{ width: 120 }}
            onChange={this.onDropDownChange}
          >
            <Option value={""}>All</Option>
            <Option value={WeightTableColumn.CARET}>Caret</Option>
            <Option value={WeightTableColumn.RATTI}>Ratti</Option>
            <Option value={WeightTableColumn.GRAM}>Gram</Option>
          </Select>
        </div>
        <br />
        {weightCategory && weightCategory !== "" && (
          <div>
            <h5 style={{ fontSize: "14px" }}>Select Weight Range</h5>
            <Slider
              style={{
                width: "100%",
                background: "white",
              }}
              max={maxWeightRangeValues}
              min={minWeightRangeValues}
              marks={costMarks}
              range
              defaultValue={[lowerWeight, upperWeight]}
              onAfterChange={(e) => this.handleChangeSlider(e)}
            />
          </div>
        )}
      </>
    );
  }
}

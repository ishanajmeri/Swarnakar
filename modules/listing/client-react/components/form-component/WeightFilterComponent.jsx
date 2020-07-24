import React from "react";
import { Select, Row, Col, Slider } from "antd";
import { WeightTableColumn } from "@gqlapp/listing-common";
import SliderControlled from "./FIlterSliderControlledComponent";
const { Option } = Select;

export default class WeightCategoryFilter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { filterValue: props.filterValue };
    this.onDropDownChange = this.onDropDownChange.bind(this);
    this.handleChangeSlider = this.handleChangeSlider.bind(this);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps !== this.props) {
      this.setState({ filterValue: this.props.filterValue });
    }
  }

  onDropDownChange = (value) => {
    var filterValue = this.state.filterValue;
    filterValue.weightCategory = value;
    console.log(value);
    this.setState({ filterValue });
  };

  handleChangeSlider = (e) => {
    const { onWeightChange } = this.props;
    const { weightCategory } = this.state.filterValue;
    onWeightChange(weightCategory, e[0], e[1]);
    console.log(e, weightCategory);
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
            value={
              this.props.filterValue && this.props.filterValue.weightCategory
            }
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
            <SliderControlled
              style={{
                width: "100%",
                background: "white",
              }}
              max={maxWeightRangeValues}
              min={minWeightRangeValues}
              marks={costMarks}
              range
              value={[lowerWeight, upperWeight]}
              handleSliderChange={(e) => this.handleChangeSlider(e)}
            />
          </div>
        )}
      </>
    );
  }
}

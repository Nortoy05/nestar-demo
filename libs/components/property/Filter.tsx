import React, { useState } from "react";
import {
  Stack,
  Typography,
  Checkbox,
  Button,
  OutlinedInput,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
  IconButton,
} from "@mui/material";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import RefreshIcon from "@mui/icons-material/Refresh";
import { propertySquare } from "../../config";

const locations = ["SEOUL", "BUSAN", "INCHEON", "DAEGU"];
const types = ["APARTMENT", "VILLA", "HOUSE"];
const roomCounts = ["Any", "1", "2", "3", "4", "5+"];
const options = ["Buy", "Rent"];

const emptyFilter = {
  text: "",
  checked: [] as string[],
  rooms: "Any",
  bedrooms: "Any",
  squareMin: 0,
  squareMax: 500,
  priceMin: "0",
  priceMax: "2000000",
};

const Filter = () => {
  const [filter, setFilter] = useState({
    ...emptyFilter,
    checked: ["BUSAN", "VILLA", "Rent"],
  });

  const change = (input: Partial<typeof emptyFilter>) => {
    setFilter((prev) => ({ ...prev, ...input }));
  };

  const toggleCheckbox = (value: string) => {
    const checked = filter.checked.includes(value)
      ? filter.checked.filter((ele) => ele !== value)
      : [...filter.checked, value];
    change({ checked });
  };

  const renderCheckbox = (value: string) => (
    <Stack className={"input-box"} key={value}>
      <Checkbox
        id={value}
        className={"property-checkbox"}
        color="default"
        size="small"
        checked={filter.checked.includes(value)}
        onChange={() => toggleCheckbox(value)}
      />
      <label htmlFor={value} style={{ cursor: "pointer" }}>
        <Typography className={"property-type"}>{value}</Typography>
      </label>
    </Stack>
  );

  const renderCounts = (name: "rooms" | "bedrooms") => (
    <Stack className={"button-group"}>
      {roomCounts.map((count) => (
        <Button
          key={count}
          className={filter[name] === count ? "active" : ""}
          onClick={() => change({ [name]: count })}
        >
          {count}
        </Button>
      ))}
    </Stack>
  );

  const renderSquare = (name: "squareMin" | "squareMax", label: string) => (
    <FormControl>
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <Select
        labelId={`${name}-label`}
        id={name}
        label={label}
        value={filter[name]}
        onChange={(e) => change({ [name]: Number(e.target.value) })}
      >
        {propertySquare.map((square: number) => (
          <MenuItem value={square} key={square}>
            {square}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"} mb={"40px"}>
        <Typography className={"title-main"}>Find your home</Typography>
        <Stack className={"input-box"}>
          <OutlinedInput
            value={filter.text}
            type={"text"}
            className={"search-input"}
            placeholder={"What are you looking for?"}
            onChange={(e) => change({ text: e.target.value })}
            endAdornment={
              <CancelRoundedIcon
                className={"clear-icon"}
                onClick={() => change({ text: "" })}
              />
            }
          />
          <img src={"/img/icons/search_icon.png"} alt={""} />
          <Tooltip title="Reset">
            <IconButton onClick={() => setFilter(emptyFilter)}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Location</Typography>
        {locations.map(renderCheckbox)}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Property Type</Typography>
        {types.map(renderCheckbox)}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Rooms</Typography>
        {renderCounts("rooms")}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Bedrooms</Typography>
        {renderCounts("bedrooms")}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Options</Typography>
        {options.map(renderCheckbox)}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Square Meter</Typography>
        <Stack className={"square-year-input"}>
          {renderSquare("squareMin", "Min")}
          <div className={"central-divider"}></div>
          {renderSquare("squareMax", "Max")}
        </Stack>
      </Stack>

      <Stack className={"find-your-home"}>
        <Typography className={"title"}>Price Range</Typography>
        <Stack className={"square-year-input"}>
          <input
            type="number"
            placeholder="$ min"
            min={0}
            value={filter.priceMin}
            onChange={(e) => change({ priceMin: e.target.value })}
          />
          <div className={"central-divider"}></div>
          <input
            type="number"
            placeholder="$ max"
            min={0}
            value={filter.priceMax}
            onChange={(e) => change({ priceMax: e.target.value })}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;

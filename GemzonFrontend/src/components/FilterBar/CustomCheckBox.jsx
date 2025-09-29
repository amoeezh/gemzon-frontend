import React from "react";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useState } from "react";
import CustomizedCheckbox from "../FilterBar/CustomizedCheckbox";

export default function CustomCheckBoxGroup({
  label,
  labelFontBold = true,
  checklists = [],
  onChange = () => {},
}) {
  const [checkState, setCheckState] = useState(checklists);
  const handleChange = (name, checked, idx) => {
    let newList = [...checkState];
    newList[idx].checked = checked;
    onChange(newList);
    setCheckState(newList);
  };

  return (
    <FormControl
      component="fieldset"
      variant="standard"
      sx={{
        marginTop: -1.5,
      }}
    >
      <FormLabel
        sx={{
          ...(labelFontBold && { color: "black", fontWeight: 600, mb: -1 }),
        }}
      >
        {label}
      </FormLabel>
      <FormGroup>
        {checkState.map((val, idx) => (
          <FormControlLabel
            key={idx}
            control={
              <CustomizedCheckbox
                name={val.name}
                checked={val.checked}
                onChange={(e) => handleChange(e.target.name, !val.checked, idx)}
              />
            }
            label={val.label}
          />
        ))}
      </FormGroup>
    </FormControl>
  );
}

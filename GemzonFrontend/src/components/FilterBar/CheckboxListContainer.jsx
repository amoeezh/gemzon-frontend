import React from "react";
import CustomCheckBoxGroup from "../FilterBar/CustomCheckBox";
import { Stack } from "@mui/material";
function CheckboxListContainer() {
  const checkboxData = [
    {
      title: "Stock",
      checkboxes: [
        { name: "Stock Option 1", label: "Moscow", checked: false },
        { name: "Bangkok", label: "Bangkok", checked: false },
        { name: "Dubai", label: "Dubai", checked: true },
      ],
    },
    {
      title: "Cut",
      checkboxes: [
        { name: "Hexagon", label: "Hexagon", checked: false },
        { name: "Asscher", label: "Asscher", checked: false },
        { name: "Baguette", label: "Baguette", checked: true },
        { name: "Pear", label: "Pear", checked: false },
        {
          name: "Emerald (octogon)",
          label: "Emerald (octogon)",
          checked: false,
        },
      ],
    },
    {
      title: "Origin",
      checkboxes: [
        {
          name: "United States of America",
          label: "United States of America",
          checked: false,
        },
        { name: "Brazil", label: "Brazil", checked: false },
        { name: "Pakistan", label: "Pakistan", checked: true },
        { name: "Australia", label: "Australia", checked: false },
        { name: "Vietnam", label: "Vietnam", checked: false },
      ],
    },
    {
      title: "Pair",
      checkboxes: [
        { name: "Single Gems", label: "Single Gems", checked: true },
        { name: "Paired Gems", label: "Paired Gems", checked: false },
      ],
    },
    {
      title: "Color",
      checkboxes: [
        { name: "Red", label: "Red", checked: true },
        { name: "Green", label: "Green", checked: false },
        { name: "Yellow", label: "Yellow", checked: false },
      ],
    },
  ];

  // Handle changes when checkboxes are modified
  const handleCheckboxChange = (title, newChecklist) => {
    // Handle the updated checklist here
    console.log(`Updated checklist for ${title}:`, newChecklist);
  };

  return (
    <div>
      <Stack gap={3}>
        {checkboxData.map((dataItem) => (
          <div key={dataItem.title}>
            {/* <h4>{dataItem.title}</h4> */}

            <CustomCheckBoxGroup
              label={dataItem.title}
              checklists={dataItem.checkboxes}
              onChange={(newChecklist) =>
                handleCheckboxChange(dataItem.title, newChecklist)
              }
            />
          </div>
        ))}
      </Stack>
    </div>
  );
}

export default CheckboxListContainer;

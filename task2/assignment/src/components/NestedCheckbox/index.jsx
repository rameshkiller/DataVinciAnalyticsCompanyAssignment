import React, { useState } from "react";
import "./index.css";

const NestedCheckbox = () => {
  const [selectAll, setSelectAll] = useState(false);
  const [categories, setCategories] = useState({
    fruits: {
      checked: false,
      items: {
        apple: false,
        banana: false,
        orange: false,
      },
    },
    vegetables: {
      checked: false,
      items: {
        carrot: false,
        broccoli: false,
        potato: false,
      },
    },
  });

  // Handle Select All
  const handleSelectAll = () => {
    const newValue = !selectAll;
    setSelectAll(newValue);
    const newCategories = {};
    Object.keys(categories).forEach((cat) => {
      newCategories[cat] = {
        checked: newValue,
        items: Object.fromEntries(
          Object.keys(categories[cat].items).map((item) => [item, newValue])
        ),
      };
    });
    setCategories(newCategories);
  };

  // Handle Category Check
  const handleCategory = (category) => {
    const newChecked = !categories[category].checked;
    const updatedCategory = {
      ...categories[category],
      checked: newChecked,
      items: Object.fromEntries(
        Object.keys(categories[category].items).map((item) => [item, newChecked])
      ),
    };
    const newCategories = { ...categories, [category]: updatedCategory };
    setCategories(newCategories);

    // Update selectAll
    const allChecked = Object.values(newCategories).every((cat) => cat.checked);
    setSelectAll(allChecked);
  };

  // Handle individual item check
  const handleItem = (category, item) => {
    const updatedItems = {
      ...categories[category].items,
      [item]: !categories[category].items[item],
    };
    const updatedCategory = {
      ...categories[category],
      items: updatedItems,
      checked: Object.values(updatedItems).every(Boolean),
    };
    const newCategories = { ...categories, [category]: updatedCategory };
    setCategories(newCategories);

    // Update selectAll
    const allChecked = Object.values(newCategories).every((cat) => cat.checked);
    setSelectAll(allChecked);
  };

  return (
    <div className="nested-checkbox-container">
      <h2>Nested Checkbox</h2>

      <label>
        <input
          type="checkbox"
          checked={selectAll}
          onChange={handleSelectAll}
        />
        Select All
      </label>

      {Object.keys(categories).map((category) => (
        <div key={category} className="category">
          <label>
            <input
              type="checkbox"
              checked={categories[category].checked}
              onChange={() => handleCategory(category)}
            />
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </label>
          <div className="items">
            {Object.keys(categories[category].items).map((item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={categories[category].items[item]}
                  onChange={() => handleItem(category, item)}
                />
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default NestedCheckbox;

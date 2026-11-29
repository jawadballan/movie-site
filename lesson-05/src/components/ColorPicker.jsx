import { useState } from "react";
import "./ColorPicker.css";
function ColorPicker() {
  const [color, setColor] = useState("#FFFFFF");
  function handleColorChange(event) {
    setColor(event.target.value); //set color for whatever color user choose in input
  }
  return (
    <div className="color-picker-container">
      <h1>Color Picker</h1>
      <div className="color-display" style={{ backgroundColor: color }}>
        <p>Select Color: {color}</p>
      </div>
      <label>Select a Color:</label>
      <input type="color" value={color} onChange={handleColorChange} />
    </div>
  );
}
export default ColorPicker;
//css in java we close in double {{}} style={{backgroundColor:color}}

import React, { useState } from 'react';

const ChildComponent = ({ onChildChange }) => {
  const [childState, setChildState] = useState('');

  const handleChange = (e) => {
    const newData = e.target.value;
    setChildState(newData);

    // Call the callback function to notify the parent about the change
    onChildChange(newData);
  };

  return (
    <div>
      <p>Child State: {childState}</p>
      <input type="text" value={childState} onChange={handleChange} />
    </div>
  );
};

export default ChildComponent;




// ChildComponent.js
import React from 'react';

const ChildComponent = (props) => {
  return (
    <div>
      <p>Data from parent: {props.passedData}</p>
    </div>
  );
};

export default ChildComponent;

import React, { useState } from 'react';
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  const [parentState, setParentState] = useState('');

  // Callback function to be passed to the child component
  const handleChildChange = (childData) => {
    // Do something with the data received from the child
    setParentState(childData);
  };

  return (
    <div>
      <p>Parent State: {parentState}</p>
      <ChildComponent onChildChange={handleChildChange} />
    </div>
  );
};

export default ParentComponent;





// ParentComponent.js
import React from 'react';
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  const dataFromParent = 'Hello from parent!';

  return (
    <div>
      <ChildComponent passedData={dataFromParent} />
    </div>
  );
};

export default ParentComponent;

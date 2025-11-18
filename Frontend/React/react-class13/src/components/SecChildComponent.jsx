import React from 'react'
import { useState, memo, useCallback } from 'react'

const SecChildComponent = memo(({
    name,
    onButtonClick,
    label
}) => {
  console.log("SecChildComponent Rendered for: ", label);

  let borderColor = 'black';
  if (label === 'Without Callback') {
    borderColor = 'red';
  } else if (label === 'With Callback') {
    borderColor = 'green';
  }
  return (
    <div style={{ border: `2px solid ${borderColor}`, padding: '10px', margin: '5px' }}>
        SecChildComponent
        <p>Name: {name}</p>
        <button onClick={onButtonClick}>{label}</button>
    </div>
  )
});

export default SecChildComponent;

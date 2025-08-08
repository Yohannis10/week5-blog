import React, { useState, useEffect } from 'react';

function StoreData() {
  const [data, setData] = useState(() => {
    // Initialize state with data from local storage, if available
    const storedData = localStorage.getItem('myDataKey');
    return storedData ? JSON.parse(storedData) : '';
  });

  // ... (rest of the component)
}
export default StoreData;
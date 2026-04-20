import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';

function Testing() {
  const [testingData, setTestingData] = useState(null);

  useEffect(() => {
    // Fetch testing data
    axios.get('/api/testing-data')
      .then(response => {
        setTestingData(response.data);
      })
      .catch(error => {
        console.error('Error fetching testing data:', error);
      });
  }, []);

  return (
    <div className='centerblock main-container'>
      <h2>Testing Results</h2>
      {testingData ? (
        <Bar data={testingData} />
      ) : (
        <>
          <p>Loading testing results...</p>
          <div className='card-error'>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <p>  🚀Fetching.... But there must be some issue in network, because of which we are not able to fetch the data</p>
          </div>
        </>
      )}
    </div>
  );
}

export default Testing;

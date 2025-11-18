import React from 'react'
import { useState, useEffect } from 'react'

export default function DataComponent() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://api/data');
                if (!response.ok) {
                    throw new Error(`Failed to fetch: ${response.statusText} (${response.status})`);
                }
                const result = await response.json();
                setData(result);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        console.log(data);
    }, []);

    {loading && <div>Loading...</div>}
    {error && <div>Error: {error}</div>}
    {(!data) && <div>No data available.</div>}

  return (
    <div className='p-[20px] flex flex-col space-y-[10px] border border-black rounded-[4.5px]'>
        {/* To render the fetched data */}
        DataComponent
    </div>
  )
}

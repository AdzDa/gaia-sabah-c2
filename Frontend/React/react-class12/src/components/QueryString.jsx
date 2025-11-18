import React from 'react'
import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';

const useQueryParams = () => {
    const location = useLocation();

    return useMemo(() => {
        const params = new URLSearchParams(location.search);
        const results = {};

        for (const [key, value] of params.entries()) {
            results[key] = value;
        }
        return results;
    }, [location.search]);
};

// const useSearchParams = () => {
//     const location = useLocation();

//     return useMemo(() => {          
//         return new URLSearchParams(location.search);
//     }, [location.search]);
// };

export default function QueryString() {
    const queryParams = useQueryParams();
    const id = queryParams.id;
    const category = queryParams.category || "category";
    
  return (
    <div>
        QueryString
        <p><b>ID:</b> {id}</p>
        <p><b>Category:</b> {category}</p>
    </div>
  )
}

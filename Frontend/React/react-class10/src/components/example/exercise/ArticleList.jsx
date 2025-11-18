import React from 'react'
import { useState, useEffect } from 'react'

export default function ArticleList() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const BASE_API_URL = 'https://newsdata.io/api/1/latest?apikey='; // ✅ Fixed: Removed space
    const API_KEY = 'pub_17c18fbeba964577b5a2cddb1a768ad3';
    const keyword = 'technology';

    useEffect(() => {
        const fetchArticles = async () => {
            setLoading(true);
            setError(null);
            
            try {
                const response = await fetch(`${BASE_API_URL}${API_KEY}&q=${keyword}`);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                console.log(data);

                setArticles(data.results || []); 
                
            } catch (err) {
                setError(`Failed to fetch articles: ${err.message}`);
                console.error('Error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    return (
        <div className='w-full flex flex-col space-y-[10px] p-[20px] border border-black rounded-[4.5px]'>
            <h2 className='font-bold text-[20px]'>Article List:</h2>

            {loading && <p>Loading articles...</p>}
            {error && <p className="text-red-500">Error: {error}</p>}

            <div className='flex flex-col space-y-[10px]'>
                {articles.map((article, index) => (
                    <div key={article.article_id || index} className='border border-black p-[10px] rounded-[4.5px]'>
                        <h3 className='font-semibold text-[18px]'>{article.title}</h3>
                        <p className='text-[14px] text-gray-700 mt-2'>{article.description}</p>

                        {article.link && (
                            <a 
                                href={article.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className='text-blue-500 hover:underline'
                            >
                                Read more →
                            </a>
                        )}
                    </div>
                ))}
            </div>

            {!loading && articles.length === 0 && !error && (
                <p className="text-gray-500">No articles found.</p>
            )}
        </div>
    )
}
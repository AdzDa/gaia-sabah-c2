import React from 'react'
import { useState, useEffect } from 'react'

export default function UserProfile() {
    const [user, setUser] = useState(null);
    const [post, setPost] = useState([]);
    const [loading, setLoading] = useState({ user: false, post: false });
    const [error, setError] = useState({ user: null, post: null });

    useEffect(() => {
        const fetchUserProfile = async () => {
            setLoading(prev => ({ ...prev, user: true }));
            try {
                // Simulate API call
                const users = [
                    {
                        id: 1,
                        name: 'John Doe',
                        email: 'john.doe@example.com',
                        profilePicture: 'https://via.placeholder.com/150'
                    },
                    {
                        id: 2,
                        name: 'Mary Ann Smith',
                        email: 'mary.ann@example.com',
                        profilePicture: 'https://via.placeholder.com/150'
                    }
                ];

                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 1000));
                setUser(users);
                setError(prev => ({ ...prev, user: null }));
            } catch (err) {
                setError(prev => ({ ...prev, user: 'Failed to load user profile' }));
            } finally {
                setLoading(prev => ({ ...prev, user: false }));
            }
        };

        const fetchUserPost = async () => {
            setLoading(prev => ({ ...prev, post: true }));
            try {
                // Simulate API call
                const postData = [
                    { 
                        id: 1, 
                        userId: 1,
                        title: 'My First Post', 
                        content: 'This is the content of my first post.', 
                        createdAt: '2024-01-01' 
                    },
                    { 
                        id: 2, 
                        userId: 1,
                        title: 'Another Post', 
                        content: 'More content in another post.', 
                        createdAt: '2024-01-02' 
                    },
                    { 
                        id: 3, 
                        userId: 2,
                        title: 'Another One', 
                        content: 'More contents', 
                        createdAt: '2024-01-02' 
                    }
                ];

                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 1000));
                setPost(postData);
                setError(prev => ({ ...prev, post: null }));
            } catch (err) {
                setError(prev => ({ ...prev, post: 'Failed to load user post' }));
            } finally {
                setLoading(prev => ({ ...prev, post: false }));
            }
        };

        fetchUserProfile();
        fetchUserPost();
    }, []);

return (
    <div className='flex flex-col space-y-[20px] p-[20px] border border-black rounded-[4.5px]'>
        <h2 className='font-bold text-[20px]'>Data Fetching & Loading Status</h2>

        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
            <h3 className='font-semibold text-[16px]'>User Profile</h3>

            {
                loading.user && (
                    <div>Loading user profile...</div>
                )
            }

            {
                error.user && (
                    <div className='flex flex-col space-y-[10px]'>
                        Error loading user profile: {error.user}

                        <button
                            onClick={() => window.location.reload()}
                        >
                            Retry
                        </button>
                    </div>
                )
            }

            {
                user && !loading.user && (
                    <div className='flex flex-row space-x-[10px] border border-black rounded-[4.5px] p-[10px] items-center'>
                        <img src={user[0].profilePicture} alt={user[0].name} />
                        <div className='flex flex-col'>
                            <p><b>Name:</b> {user[0].name}</p>
                            <p><b>Email:</b> {user[0].email}</p>
                        </div>
                    </div>
                )
            }
        </div>

        <div className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[20px]'>
            <h3 className='font-semibold text-[16px]'>User Post</h3>

            {
                loading.post && (
                    <div>Loading user post...</div>
                )
            }

            {
                error.post && (
                    <div className='flex flex-col space-y-[10px]'>
                        Error loading user post: {error.post}

                        <button
                            onClick={() => window.location.reload()}
                        >
                            Retry
                        </button>
                    </div>
                )
            }

            {
                post.length > 0 && !loading.post && user && (
                    <div>
                        {
                            post.map(postItem => {
                                const postAuthor = user.find(u => u.id === postItem.userId);
                                return (
                                    <div key={postItem.id} className='flex flex-col space-y-[10px] border border-black rounded-[4.5px] p-[10px] mb-[10px]'>
                                        {postAuthor && (
                                            <div className='flex flex-row space-x-[10px] items-center mb-[10px] border-b border-gray-300 pb-[10px]'>
                                                <img src={postAuthor.profilePicture} alt={postAuthor.name} className='w-[40px] h-[40px] rounded-full' />
                                                <div className='flex flex-col'>
                                                    <p className='text-sm'><b>Posted by:</b> {postAuthor.name}</p>
                                                    <p className='text-xs text-gray-600'>{postAuthor.email}</p>
                                                </div>
                                            </div>
                                        )}
                                        <h4 className='font-semibold text-[14px]'><b>Title: </b>{postItem.title}</h4>
                                        <p><b>Content: </b><i>{postItem.content}</i></p>
                                        <small><b>Created At: </b>{postItem.createdAt}</small>
                                    </div>
                                );
                            })
                        }
                    </div>
                )
            }

            {
                post.length === 0 && !loading.post && !error.post && user && (
                    <div>No posts available</div>
                )
            }
        </div>
    </div>
);
}

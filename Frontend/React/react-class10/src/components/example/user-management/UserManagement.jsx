import React from 'react'
import { useState, useEffect } from 'react'

export default function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState({
        fetch: false, 
        create: false,
        update: false,
        delete: false
    });
    const [error, setError] = useState(null);
    const [newUser, setNewUser] = useState({ 
        name: '', 
        email: '',
        role: 'user' 
    });
    const [editingUser, setEditingUser] = useState(null);

    const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

    // useEffect(() => {
    //     // Fetch users from API when component mounts
    //     const fetchUsers = async () => {
    //         setLoading((prev) => ({ ...prev, fetch: true }));
    //         try {
    //             const response = await fetch(API_BASE_URL);
    //             if (!response.ok) throw new Error('Failed to fetch users');
    //             const data = await response.json();
    //             setUsers(data);
    //         } catch (error) {
    //             setError(error.message);
    //         } finally {
    //             setLoading((prev) => ({ ...prev, fetch: false }));
    //         }
    //     };

    //     fetchUsers();
    //     console.log(users);
    // }, []);

    // Generic API call function
    const apiCall = async (
        endpoint, options = {}) => {

        const url = `${API_BASE_URL}${endpoint}`;

        const config = {
            method: options.method || 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            ...options
        };

        const response = await fetch(url, config);
        
        if (!response.ok) {
            throw new Error(`API call failed: ${response.statusText}`);
        }
        return response.json();
    };

    // Fetch all users
    const fetchUsers = async () => {
        setLoading((prev) => ({ ...prev, fetch: true }));
        setError(null);

        try {
            const data = await apiCall('/users');
            setUsers(data);
        } catch (error) {
            setError(`Failed to fetch users: ${error.message}`);
        } finally {
            setLoading((prev) => ({ ...prev, fetch: false }));
        }
    };

    // Create new user
    const createUser = async (user) => {
        setLoading((prev) => ({ ...prev, create: true }));
        setError(null);

        try {
            const newUser = await apiCall('/users', {
                method: 'POST',
                body: JSON.stringify(user)
            });

            // Mock adding user to state
            const userWithId = { ...user, id: Date.now() };
            setUsers((prevUsers) => [...prevUsers, userWithId]);
            setNewUser({ name: '', email: '', role: 'user' });

            return userWithId;
        } catch (error) {
            setError(`Failed to create user: ${error.message}`);
        } finally {
            setLoading((prev) => ({ ...prev, create: false }));
        }
    };

    // Update existing user
    const updateUser = async (userId, userData) => {
        setLoading((prev) => ({ ...prev, update: true }));
        setError(null);

        try {
            const updatedUser = await apiCall(`/users/${userId}`, {
                method: 'PUT',
                body: JSON.stringify(userData)
            });

            setUsers((prevUsers) =>
                prevUsers.map((user) => (user.id === userId ? { ...user, ...updatedUser } : user))
            );
            setEditingUser(null);

            return updatedUser;
        } catch (error) {
            setError(`Failed to update user: ${error.message}`);
        } finally {
            setLoading((prev) => ({ ...prev, update: false }));
        }
    };

    // Delete user
    const deleteUser = async (userId) => {
        setLoading((prev) => ({ ...prev, delete: true }));
        setError(null);

        try {
            await apiCall(`/users/${userId}`, {
                method: 'DELETE'
            });

            setUsers((prevUsers) =>
                prevUsers.filter((u) => u.id !== userId)
            );
        } catch (error) {
            setError(`Failed to delete user: ${error.message}`);
        } finally {
            setLoading((prev) => ({ ...prev, delete: false }));
        }
    };

    const handleCreateSubmit = async (e) => {
        e.preventDefault();

        if (!newUser.name || !newUser.email) {
            setError('Name and email are required');
            return;
        }

        try {
            await createUser(newUser);
        } catch (err) {
            // Already handled
        }
    };

    const handleUpdateSubmit = async (e) => {
        e.preventDefault();

        if (!editingUser.name || !editingUser.email) {
            setError('Name and email are required');
            return;
        }

        try {
            await updateUser(editingUser.id, editingUser);
        } catch (err) {
            // Already handled
        }
    };

  return (
    <div className='flex flex-col space-y-[10px] p-[20px] border border-black rounded-[4.5px]'>
        <h2 className='font-bold text-[20px]'>User Management</h2>

        <div>
            {error && (
                <div className="error-banner">
                    <p>❌ {error}</p>
                    <button onClick={() => setError(null)}>×</button>
                </div>
            )}

            {/* Create User Form */}
            <div className="border border-black rounded-[4.5px] p-[10px]">
                <h3 className='font-bold'>Add New User</h3>

                <form 
                    onSubmit={handleCreateSubmit}
                    className="flex flex-row space-x-[10px]"    
                >
                    <input
                        type="text"
                        placeholder="Name"
                        value={newUser.name}
                        onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={newUser.email}
                        onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                        required
                    />

                    <select
                        value={newUser.role}
                        onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value }))}
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="moderator">Moderator</option>
                    </select>

                    <button type="submit" disabled={loading.create}>
                        {loading.create ? 'Creating...' : 'Create User'}
                    </button>
                </form>
            </div>

            {/* Users List */}
            <div className="users-section">
                <div className="section-header">
                    <h3>Users ({users.length})</h3>

                    <button onClick={fetchUsers} disabled={loading.fetch}>
                        {loading.fetch ? 'Refreshing...' : 'Refresh'}
                    </button>
                </div>

                {loading.fetch && users.length === 0 ? (
                <div className="loading">Loading users...</div>
                ) : (
                <div className="users-grid">
                    {users.map(user => (
                    <div key={user.id} 
                        className="border border-black rounded-[4.5px] p-[10px] flex flex-col space-y-[10px]">
                        {editingUser?.id === user.id ? (
                        <form 
                            onSubmit={handleUpdateSubmit}
                            className='flex flex-row space-x-[10px]'
                        >
                            <input
                            type="text"
                            value={editingUser.name}
                            onChange={(e) => setEditingUser(prev => ({ ...prev, name: e.target.value }))}
                            required
                            />
                            <input
                            type="email"
                            value={editingUser.email}
                            onChange={(e) => setEditingUser(prev => ({ ...prev, email: e.target.value }))}
                            required
                            />
                            <div className="edit-actions">

                            <div className='flex flex-row space-x-[10px]'>
                                <button type="submit" disabled={loading.update}>
                                    {loading.update ? 'Saving...' : 'Save'}
                                </button>
                                
                                <button type="button" onClick={() => setEditingUser(null)}>
                                    Cancel
                                </button>
                            </div>
                            </div>
                        </form>
                        ) : (
                        <>
                            <h4>{user.name}</h4>
                            <p>{user.email}</p>
                            <p>Role: {user.role || 'user'}</p>
                            <div className="user-actions">

                            <button onClick={() => setEditingUser(user)}>
                                Edit
                            </button>

                            <button 
                                onClick={() => deleteUser(user.id)}
                                disabled={loading.delete}
                                className="delete-btn"
                            >
                                Delete
                            </button>
                            </div>
                        </>
                        )}
                    </div>
                    ))}
                </div>
                )}

                {users.length === 0 && !loading.fetch && (
                <div className="empty-state">
                    <p>No users found. Create your first user above!</p>
                </div>
                )}
            </div>
        </div>
    </div>
  )
}

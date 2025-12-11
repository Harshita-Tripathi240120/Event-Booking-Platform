import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { FaCheckCircle, FaTimesCircle, FaTrash, FaUserShield, FaUser } from 'react-icons/fa';

const UserListPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user: adminUser } = useContext(AuthContext);

    const fetchUsers = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${adminUser.token}`,
                },
            };
            const { data } = await axios.get('/api/admin/users', config);
            setUsers(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Could not fetch users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (adminUser && adminUser.isAdmin) {
            fetchUsers();
        }
    }, [adminUser]);

    const toggleBlockHandler = async (userId, isBlocked) => {
        const action = isBlocked ? 'unblock' : 'block';
        if (window.confirm(`Are you sure you want to ${action} this user?`)) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${adminUser.token}`,
                    },
                };
                await axios.put(`/api/admin/users/${userId}/toggle-block`, {}, config);
                // Refresh the list to show the updated status
                fetchUsers();
            } catch (err) {
                alert(`User could not be ${action}ed.`);
            }
        }
    };

    const deleteHandler = async (userId) => {
        if (window.confirm('Are you sure you want to permanently delete this user?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${adminUser.token}`,
                    },
                };
                await axios.delete(`/api/admin/users/${userId}`, config);
                setUsers(users.filter((u) => u._id !== userId));
            } catch (err) {
                alert('User could not be deleted.');
            }
        }
    };

    if (loading) return <p className="text-center p-8">Loading users...</p>;
    if (error) return <p className="text-center p-8 text-red-500">{error}</p>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Users</h1>
            <div className="bg-white shadow-md rounded-lg overflow-x-auto">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Role</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <p className="text-gray-900 whitespace-no-wrap">{user.name}</p>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <p className="text-gray-900 whitespace-no-wrap">{user.email}</p>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {user.isAdmin ? (
                                        <span className="relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight">
                                            <span aria-hidden className="absolute inset-0 bg-green-200 opacity-50 rounded-full"></span>
                                            <span className="relative flex items-center"><FaUserShield className="mr-1" /> Admin</span>
                                        </span>
                                    ) : (
                                        <span className="relative inline-block px-3 py-1 font-semibold text-gray-700 leading-tight">
                                            <span aria-hidden className="absolute inset-0 bg-gray-200 opacity-50 rounded-full"></span>
                                            <span className="relative flex items-center"><FaUser className="mr-1" /> User</span>
                                        </span>
                                    )}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {user.isBlocked ? (
                                        <span className="text-red-500 flex items-center"><FaTimesCircle className="mr-1" /> Blocked</span>
                                    ) : (
                                        <span className="text-green-500 flex items-center"><FaCheckCircle className="mr-1" /> Active</span>
                                    )}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-right">
                                    <button onClick={() => toggleBlockHandler(user._id, user.isBlocked)} className={`font-semibold py-1 px-3 rounded text-white mr-2 ${user.isBlocked ? 'bg-green-500 hover:bg-green-600' : 'bg-yellow-500 hover:bg-yellow-600'}`}>
                                        {user.isBlocked ? 'Unblock' : 'Block'}
                                    </button>
                                    <button onClick={() => deleteHandler(user._id)} className="text-red-600 hover:text-red-900">
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserListPage;


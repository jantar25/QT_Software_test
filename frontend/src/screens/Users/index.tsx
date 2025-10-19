import { useState, useEffect } from 'react';
import toast from "react-hot-toast";
import { UserPen, ShieldCheck, ShieldBan, Trash } from 'lucide-react'
import { Link } from 'react-router-dom';

import { fetchPublicKey, fetchUsersProto } from "../../lib/api";
import { verifySignature } from "../../lib/cryptoVerify";
import Pagination from '../../components/Pagination';
import Spinner from '../../components/Spinner/Spinner';
import PopModal from '../../components/Modals/PopModal';
import UserModel from '../../components/Modals/UserModel';
import { formatDate, displayUserRole } from '../../utils/helper';

interface User {
    id: string;
    email: string;
    role: string;
    status: string;
    createdAt: string;
}

interface MyUsers {
    totalPages: number;
    totalUsers: number;
    page: number;
    limit: number;
    users: User[];
}

interface UserParams {
    page: number;
    limit: number;
}


const Users = () => {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [toggleActivate, setToggleActivate] = useState<User | null>(null);
    const [toggleDeletion, setToggleDeletion] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [usersList, setUsersList] = useState<MyUsers>({
        totalPages: 1,
        totalUsers: 1,
        page: 1,
        limit: 10,
        users: [],
      })
    const [isFetching, setIsFetching] = useState<boolean>(false);
    
    const searchParams: UserParams = {
        page: usersList.page,
        limit: usersList.limit,
      }
    
      const indexOfLastEntry = searchParams.page * searchParams.limit
      const indexOfFirstEntry = indexOfLastEntry - searchParams.limit

    const handleToggleEditUser = (userToEdit: User) => {
        setSelectedUser(userToEdit);
    };

    const handleToggleDeleteUser = (userToDelete: User) => {
        setToggleDeletion(userToDelete);
    };

    const getUsers = async () => {
        setIsFetching(true);
        try {
            const pubKey = await fetchPublicKey();
            const allUsers = await fetchUsersProto();
            const verifiedUsers = [];
    
            for (const u of allUsers) {
                const valid = await verifySignature(pubKey, u.email, u.signature);
                if (valid) verifiedUsers.push(u);
            }

            setUsersList({
                totalPages: Math.ceil(verifiedUsers.length / searchParams.limit),
                totalUsers: verifiedUsers.length,
                page: searchParams.page,
                limit: searchParams.limit,
                users: verifiedUsers.slice(indexOfFirstEntry, indexOfLastEntry),
            });
            setIsFetching(false);
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "An error occurred during fetching";
            toast.error(errorMessage, {
              position: "top-center",
              duration: 3000,
              className: "danger",
            });
            setIsFetching(false);
        }
    }

    const handlePageChange = (page: number) => {
        setUsersList({ ...usersList, page: page })
        getUsers()
      }


    const handleCloseUserEdition = () => {
        setSelectedUser(null)
        getUsers();
    }

    const handleUserStatus = async (userToUpdate: User) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/users/${userToUpdate?.id}`, {
                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: userToUpdate.status === 'active' ? 'inactive' : 'active', role: userToUpdate.role }),
              });

            if (response.status === 200) {
                const successMessage = 'User status updated successfully';
                toast.success(successMessage, {
                  position: "top-center",
                  duration: 3000,
                  className: "success",
                });
                getUsers()
                setToggleActivate(null)
            }
        } catch (error:any) {
            const errorMessage = error.response?.data?.message || error.message || "An error occurred during fetching";
            toast.error(errorMessage, {
              position: "top-center",
              duration: 3000,
              className: "danger",
            });
        } finally {
            setLoading(false);
        }
      }

      const handleUserDeletion = async (userToUpdate: User) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/users/${userToUpdate?.id}`, {
                method: 'DELETE'
            });
            if (response.status === 204) {
                const successMessage = 'User deleted successfully';
                toast.success(successMessage, {
                  position: "top-center",
                  duration: 3000,
                  className: "success",
                });
                getUsers()
                setToggleDeletion(null)
            }
        } catch (error:any) {
            const errorMessage = error.response?.data?.message || error.message || "An error occurred during fetching";
            toast.error(errorMessage, {
              position: "top-center",
              duration: 3000,
              className: "danger",
            });
        } finally {
            setLoading(false);
        }
      }
    
    useEffect(() => {
        getUsers();
    }, []);

    return (
        <div className="min-h-screen py-16 px-4 md:px-16">
            <div className="mb-4 text-sm text-gray-500">
            Dashboard <span className="text-green-700">Users</span>
            </div>
            <h1 className="text-3xl font-bold mb-4">Users</h1>
            <div className="flex justify-end mb-4">
                <Link to="/create" className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 cursor-pointer">
                    Create User
                </Link>
            </div>

            <div className="overflow-x-scroll">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                <thead>
                    <tr className="bg-gray-50 text-left">
                    <th className="px-4 py-3 border-b text-gray-600">Email</th>
                    <th className="px-4 py-3 border-b text-gray-600">Role</th>
                    <th className="px-4 py-3 border-b text-gray-600">Status</th>
                    <th className="px-4 py-3 border-b text-gray-600">Created At</th>
                    <th className="px-4 py-3 border-b text-gray-600">Actions</th>
                    </tr>
                </thead>
                {isFetching ? (
                    <tbody>
                        <tr>
                          <td colSpan={5} className="text-center py-4">
                            <div className="flex justify-center items-center w-full h-full">
                              <Spinner />
                            </div>
                          </td>
                        </tr>
                    </tbody>
                ): (
                    usersList.users.length === 0 ? (
                        <tbody>
                        <tr>
                            <td colSpan={5} className="text-center py-4">No users found</td>
                        </tr>
                        </tbody>
                    ) : (
                    <tbody>
                        {usersList.users.map((user, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="px-4 py-3 flex items-center space-x-3">
                                <div className="w-8 md:w-12 h-8 md:h-12 text-white bg-green-500 rounded-full flex items-center justify-center bg-main cursor-pointer">
                                    <p className="text-lg md:text-xl text-yellow-extended font-bold">{user.email?.charAt(0).toUpperCase()}</p>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500">{user.email}</div>
                                </div>
                            </td>
                            <td className="px-4 py-3 text-gray-700">{displayUserRole(user.role)}</td>
                            <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded text-sm ${user.status === 'active'? "bg-green-100 text-green-700": "bg-red-100 text-red-700"}`}>
                                    {user.status === 'active' ? "Active" : "Inactive"}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-gray-700">
                                {user.createdAt && formatDate(user.createdAt)}
                            </td>
                            <td className="px-4 py-3 text-gray-700">
                                <div className="relative">
                                    <button onClick={() => handleToggleEditUser(user)} className="p-1 rounded-full hover:bg-gray-100" >
                                        <UserPen />
                                    </button>
                                    <button onClick={() => setToggleActivate(user)} className="p-1 rounded-full hover:bg-gray-100" >
                                        {user.status === 'active' ? <ShieldBan /> : <ShieldCheck />}
                                    </button>
                                    <button onClick={() => handleToggleDeleteUser(user)} className="p-1 rounded-full hover:bg-gray-100" >
                                       <Trash />
                                    </button>
                                </div>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    )

                )}
                </table>
            </div>
            <div className="mt-4">
                {usersList.users.length > 0 && (
                    <Pagination
                        currentPage={usersList.page}
                        totalPages={usersList.totalPages}
                        onPageChange={handlePageChange}
                        indexOfFirstEntry={indexOfFirstEntry}
                        indexOfLastEntry={indexOfLastEntry}
                        totalEntries={usersList.totalUsers}
                    />
                )}
            </div>

            {toggleActivate && (
                <PopModal
                    title={ `You are about to ${toggleActivate.status === 'active' ? 'deactivate' : 'activate'} this User`}
                    message={`Are you sure you want to ${toggleActivate?.status === 'active' ? 'deactivate' : 'activate'}
                    this user? This user will ${toggleActivate?.status === 'active' ? 'not' : ''} be able to access the system.`}
                    onClose={() => setToggleActivate(null)}
                    onContinue={() => handleUserStatus(toggleActivate)}
                    loading={loading}
                />
            )}

            {toggleDeletion && (
                <PopModal
                    title={ `You are about to delete permanently this User`}
                    message={`Are you sure you want to permanently delete this user? 
                    This user will not be able to access the system and all data will be removed.`}
                    onClose={() => setToggleDeletion(null)}
                    onContinue={() => handleUserDeletion(toggleDeletion)}
                    loading={loading}
                />
            )}

            {selectedUser && (
                <UserModel handleClose={handleCloseUserEdition} selectedUser={selectedUser} />
            )}
        </div>
    );
};

export default Users;

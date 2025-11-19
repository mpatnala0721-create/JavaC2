// UsersList page
import React, { useState } from "react";
import { createPortal } from "react-dom";
import {
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaTimes,
  FaCheck,
  FaBan,
  FaUnlock,
  FaCalendarAlt,
  FaShoppingCart,
  FaUtensils,
} from "react-icons/fa";
import UserEdit from "./UserEdit.jsx";

// Sample user data - replace with API call
const sampleUsers = [
  {
    id: 1,
    name: "Navaneeth Reddy",
    mobile: "+91 98765 43210",
    email: "navaneeth@gamil.com",
    bookings: 12,
    purchaseCount: 8,
    cateringServices: 3,
    isBlocked: false,
    status: "Active",
    location: "Hyderabad",
  },
  {
    id: 2,
    name: "Anil Reddy",
    mobile: "+91 98765 43211",
    email: "gudi@gmail.com",
    bookings: 8,
    purchaseCount: 5,
    cateringServices: 2,
    isBlocked: true,
    status: "Inactive",
    location: "Bangalore",
  },
  {
    id: 3,
    name: "Avinash",
    mobile: "+91 98765 43212",
    email: "avi@gmail.com",
    bookings: 15,
    purchaseCount: 10,
    cateringServices: 4,
    isBlocked: false,
    status: "Active",
    location: "Chennai",
  },
  {
    id: 4,
    name: "srinivas",
    mobile: "+91 98765 43213",
    email: "srinivas@gmail.com",
    bookings: 6,
    purchaseCount: 4,
    cateringServices: 1,
    isBlocked: false,
    status: "Active",
    location: "Mumbai",
  },
  {
    id: 5,
    name: "Rakesh",
    mobile: "+91 98765 43214",
    email: "rakesh@example.com",
    bookings: 20,
    purchaseCount: 15,
    cateringServices: 5,
    isBlocked: true,
    status: "Inactive",
    location: "Pune",
  },
  {
    id: 6,
    name: "madhu",
    mobile: "+91 98765 43215",
    email: "madhu@example.com",
    bookings: 9,
    purchaseCount: 6,
    cateringServices: 2,
    isBlocked: false,
    status: "Active",
    location: "Delhi",
  },
];

export default function UsersList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState(sampleUsers);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [showUserDetail, setShowUserDetail] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [deleteSuccessMessage, setDeleteSuccessMessage] = useState("");
  const [showEditSuccess, setShowEditSuccess] = useState(false);
  const [editSuccessMessage, setEditSuccessMessage] = useState("");
  // const [status, setStatus] = useState(false);

  // Filter users based on search query
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.mobile.includes(searchQuery)
  );

  // Action handlers
  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowUserDetail(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowEditModal(true);
  };

  const handleDeleteUser = (user) => {
    setUserToDelete(user);
    setShowDeleteConfirm(true);
  };

    const handleBlockUnblockUser = (user) => {
    const updatedUsers = users.map(u => 
      u.id === user.id ? { ...u, isBlocked: !u.isBlocked } : u
    );
    setUsers(updatedUsers);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      const deletedUserName = userToDelete.name;
      setUsers(users.filter((user) => user.id !== userToDelete.id));

      // Close delete confirmation
      setShowDeleteConfirm(false);
      setUserToDelete(null);
      
      // Show success message without modal overlay
      setDeleteSuccessMessage(`User "${deletedUserName}" has been deleted successfully!`);
      setShowDeleteSuccess(true);
      
      // Auto close after 3 seconds
      setTimeout(() => {
        setShowDeleteSuccess(false);
      }, 3000);
    }
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setUserToDelete(null);
  };

  const closeUserDetail = () => {
    setShowUserDetail(false);
    setSelectedUser(null);
  };

  const closeEditModal = () => {
    setShowEditModal(false);
    setEditingUser(null);
  };

  const handleSaveUser = (updatedUser) => {
    setUsers(
      users.map((user) =>
        user.id === updatedUser.id ? { ...updatedUser } : user
      )
    );

    // Show edit success toast
    setEditSuccessMessage(
      `User "${updatedUser.name}" has been updated successfully!`
    );
    setShowEditSuccess(true);

    // Auto close the success toast after 3 seconds
    setTimeout(() => {
      setShowEditSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-4 md:space-y-6 w-full max-w-full overflow-x-hidden">
      {/* Delete Success Popup */}
      {showDeleteSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]" style={{top: 0, left: 0, right: 0, bottom: 0}}>
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
                <FaCheck className="text-green-600 text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-orange-900 mb-2">Success!</h3>
              <p className="text-orange-700 mb-6">{deleteSuccessMessage}</p>
              <button
                onClick={() => setShowDeleteSuccess(false)}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Success Popup */}
      {showEditSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]" style={{top: 0, left: 0, right: 0, bottom: 0}}>
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
                <FaCheck className="text-green-600 text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-orange-900 mb-2">Success!</h3>
              <p className="text-orange-700 mb-6">{editSuccessMessage}</p>
              <button
                onClick={() => setShowEditSuccess(false)}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-orange-900">
            Users
          </h1>
          <p className="text-xs md:text-sm text-orange-800">
            Manage all users in the platform
          </p>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-md p-6 border border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-600">Total Bookings</p>
              <p className="text-2xl font-bold text-orange-900">
                {users.reduce((sum, user) => sum + (user.bookings || 0), 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FaCalendarAlt className="text-orange-600 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-600">Total Purchases</p>
              <p className="text-2xl font-bold text-orange-900">
                {users.reduce((sum, user) => sum + (user.purchaseCount || 0), 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FaShoppingCart className="text-orange-600 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-600">Catering Services</p>
              <p className="text-2xl font-bold text-orange-900">
                {users.reduce((sum, user) => sum + (user.cateringServices || 0), 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FaUtensils className="text-orange-600 text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white shadow-md">

        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400" />
            <input
              type="text"
              placeholder="Search by name, email, or mobile..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
            />
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto -mx-4 md:mx-0">
          <div className="inline-block min-w-full px-4 md:px-0">
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="border-b border-orange-200 bg-orange-50/50">
                  <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Name
                  </th>
                  <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Mobile Number
                  </th>
                  <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900 hidden md:table-cell">
                    Email
                  </th>
                  <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Status
                  </th>
                  <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900 text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="py-8 text-center text-orange-600"
                    >
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-orange-100 hover:bg-orange-50/50 transition-colors"
                    >
                      <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-900 font-medium">
                        <div className="flex items-center gap-2">
                          <span>{user.name}</span>
                          {user.isBlocked && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              Blocked
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-700">
                        {user.mobile}
                      </td>
                      <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-700 hidden md:table-cell">
                        {user.email}
                      </td>
                      <td className="py-3 px-3 md:px-4 text-xs md:text-sm hidden md:table-cell">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          user.status === 'Active' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 md:px-4 text-xs md:text-sm">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleViewUser(user)}
                            className="p-1.5 rounded-md text-orange-600 hover:bg-orange-100 transition-colors"
                            aria-label="View user"
                            title="View"
                          >
                            <FaEye className="text-sm" />
                          </button>
                          <button
                            onClick={() => handleEditUser(user)}
                            className="p-1.5 rounded-md text-orange-600 hover:bg-orange-100 transition-colors"
                            aria-label="Edit user"
                            title="Edit"
                          >
                            <FaEdit className="text-sm" />
                          </button>
                          <button
                            onClick={() => handleBlockUnblockUser(user)}
                            className={`p-1.5 rounded-md transition-colors ${
                              user.isBlocked
                                ? "text-green-600 hover:bg-green-100"
                                : "text-yellow-600 hover:bg-yellow-100"
                            }`}
                            aria-label={
                              user.isBlocked ? "Unblock user" : "Block user"
                            }
                            title={user.isBlocked ? "Unblock" : "Block"}
                          >
                            {user.isBlocked ? (
                              <FaUnlock className="text-sm" />
                            ) : (
                              <FaBan className="text-sm" />
                            )}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user)}
                            className="p-1.5 rounded-md text-red-600 hover:bg-red-100 transition-colors"
                            aria-label="Delete user"
                            title="Delete"
                          >
                            <FaTrash className="text-sm" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination Info */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-orange-700">
          <div>
            Showing {filteredUsers.length} of {users.length} users
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1 rounded-md border border-orange-200 hover:bg-orange-50 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled
            >
              Previous
            </button>
            <span className="px-3 py-1">Page 1 of 1</span>
            <button
              className="px-3 py-1 rounded-md border border-orange-200 hover:bg-orange-50 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled
            >
              Next
            </button>
          </div>
        </div>
      </div>
      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && createPortal(
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]" 
          style={{
            position: 'fixed !important',
            top: '0 !important',
            left: '0 !important',
            right: '0 !important',
            bottom: '0 !important',
            width: '100vw !important',
            height: '100vh !important'
          }}
        >
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Confirm Delete
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete user "{userToDelete?.name}"? This
              action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
      {/* User Detail Modal */}
      {showUserDetail && selectedUser && createPortal(
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]" 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 9999
          }}
        >
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-orange-900">
                User Details
              </h3>
              <button
                onClick={closeUserDetail}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Name
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.name}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Email
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.email}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Mobile Number
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.mobile}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Status
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.status}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Total Bookings
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.bookings}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Purchase Count
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.purchaseCount}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Catering Services
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.cateringServices}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Location
                  </label>
                  <p className="text-orange-900 font-medium">
                    {selectedUser.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={closeUserDetail}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
      {/* Edit User Modal */}
      <UserEdit
        user={editingUser}
        isOpen={showEditModal}
        onClose={closeEditModal}
        onSave={handleSaveUser}
      />
    </div>
  );
}

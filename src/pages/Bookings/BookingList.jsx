// BookingList page
import React, { useState } from "react";
import { createPortal } from "react-dom";
import { 
  FaSearch, 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaTimes,
  FaCheck,
  FaDownload,
  FaMapMarkerAlt,
  FaCalendarAlt 
} from "react-icons/fa";
import BookingsEdit from "./BookingsEdit";

const sampleBookings = [
  {
    id: "Bk001",
    bookingId: "Bk001",
    userName: "Navaneeth Reddy",
    purohitName: "Amarnath swami",
    serviceName: "Homam",
    dateTime: "2025-11-20 10:00 AM",
    bookingStatus: "confirmed",
    location: "Hyderabad",
  },
  {
    id: "Bk002",
    bookingId: "Bk002",
    userName: " Avinash Kumar",
    purohitName: "Rameshwar Ji",
    serviceName: "Puja",
    dateTime: "2025-11-15 11:40 AM",
    bookingStatus: "completed",
    location: "Kamareddy",
  },

  {
    id: "Bk003",
    bookingId: "Bk003",
    userName: " Priya Sharma",
    purohitName: "Arun Kumar Akula",
    serviceName: "Vahana Pooja",
    dateTime: "2025-11-15 11:40 AM",
    bookingStatus: "pending",
    location: "Siddipet",
  },

  {
    id: "Bk004",
    bookingId: "Bk004",
    userName: " Aditya Verma",
    purohitName: "Lakshman swami",
    serviceName: "Puja",
    dateTime: "2025-10-20 12:00 AM",
    bookingStatus: "canceled",
    location: "Gachibowli",
  },

  
];

export default function BookingList() {
  const [userName, setUserName] = useState("");
  const [purohitName, setPurohitName] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [bookingStatus, setBookingStatus] = useState("");
  const [location, setLocation] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [bookings, setBookings] = useState(sampleBookings);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showBookingDetail, setShowBookingDetail] = useState(false);
  const [bookingToDelete, setBookingToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedPurohit, setSelectedPurohit] = useState("");
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [deleteSuccessMessage, setDeleteSuccessMessage] = useState("");
  const [showEditSuccess, setShowEditSuccess] = useState(false);
  const [editSuccessMessage, setEditSuccessMessage] = useState("");
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // derive unique options for selects
  const services = Array.from(new Set(bookings.map(b => b.serviceName))).filter(Boolean);
  const locations = Array.from(new Set(bookings.map(b => b.location))).filter(Boolean);
  const purohits = Array.from(new Set(bookings.map(b => b.purohitName))).filter(Boolean);
  const statuses = Array.from(new Set(bookings.map(b => b.bookingStatus))).filter(Boolean);

  const clearFilters = () => {
    setSelectedService("");
    setSelectedLocation("");
    setSelectedStatus("");
    setSelectedPurohit("");
    setSearchQuery("");
  };

  const filteredBookings = bookings.filter((booking) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery = !q || [booking.userName, booking.purohitName, booking.serviceName, booking.location]
      .some(f => (f || '').toLowerCase().includes(q));
    const matchesService = !selectedService || booking.serviceName === selectedService;
    const matchesLocation = !selectedLocation || booking.location === selectedLocation;
    const matchesStatus = !selectedStatus || booking.bookingStatus === selectedStatus;
    const matchesPurohit = !selectedPurohit || booking.purohitName === selectedPurohit;

    return matchesQuery && matchesService && matchesLocation && matchesStatus && matchesPurohit;
  });

  const handleViewBooking = (booking) => {
    setSelectedBooking(booking);
    setShowBookingDetail(true);
  };

  const handleEditBooking = (booking) => {
    setEditingBooking(booking);
    setShowEditModal(true);
  };

  const handleDeleteBooking = (booking) => {
    setBookingToDelete(booking);
    setShowDeleteConfirm(true);
  };

  const handleSaveBooking = (updatedBooking) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === updatedBooking.id ? { ...updatedBooking } : booking
      )
    );

    setEditSuccessMessage(`Booking ${updatedBooking.bookingId} updated successfully!`);
    setShowEditSuccess(true);
  };

  const confirmDelete = () => {
    setBookings(bookings.filter(booking => booking.id !== bookingToDelete.id));
    setShowDeleteConfirm(false);
    
    // Show delete success message
    setDeleteSuccessMessage(`Booking ${bookingToDelete.bookingId} deleted successfully!`);
    setBookingToDelete(null);
    setShowDeleteSuccess(true);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setBookingToDelete(null);
  };

  const closeBookingDetail = () => {
    setShowBookingDetail(false);
    setSelectedBooking(null);
  };

  const handleDownloadPDF = () => {
    // Filter bookings by date range
    const filteredData = bookings.filter(booking => {
      if (!fromDate && !toDate) return true;
      
      const bookingDate = new Date(booking.dateTime);
      const from = fromDate ? new Date(fromDate) : new Date('1900-01-01');
      const to = toDate ? new Date(toDate) : new Date('2100-12-31');
      
      return bookingDate >= from && bookingDate <= to;
    });

    // Create PDF content
    let pdfContent = `
Bookings Report
${fromDate ? `From: ${fromDate}` : ''} ${toDate ? `To: ${toDate}` : ''}
Generated on: ${new Date().toLocaleDateString()}

==================================================

`;

    filteredData.forEach((booking, index) => {
      pdfContent += `
${index + 1}. Booking ID: ${booking.bookingId}
   User Name: ${booking.userName}
   Purohit: ${booking.purohitName}
   Service: ${booking.serviceName}
   Date & Time: ${booking.dateTime}
   Location: ${booking.location}
   Status: ${booking.bookingStatus}
   
`;
    });

    pdfContent += `
==================================================
Total Bookings: ${filteredData.length}
Report generated from BMP Admin Dashboard
`;

    // Create and download the file as text (you can integrate jsPDF here for proper PDF)
    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bookings-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    setShowDownloadModal(false);
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="space-y-4 md:space-y-6 w-full max-w-full overflow-x-hidden">
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-orange-900">
                  Bookings
                </h1>
                <p className="text-xs md:text-sm text-orange-800">
                  Manage all bookings in the platform
                </p>
              </div>
              <button
                onClick={() => setShowDownloadModal(true)}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center gap-2"
              >
                <FaDownload className="text-sm" />
                Download Report
              </button>
            </header>
            {/* Search and Filters */}
            <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white shadow-md">
      
              <div className="flex flex-col gap-4 mb-4">
                <div className="flex-1 relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400" />
                  <input
                    type="text"
                    placeholder="Search by user name, purohit, service, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
                  />
                </div>

                {/* Filters row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs text-orange-700 mb-1">Service</label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="">All Services</option>
                      {services.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-orange-700 mb-1">Purohit</label>
                    <select
                      value={selectedPurohit}
                      onChange={(e) => setSelectedPurohit(e.target.value)}
                      className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="">All Purohits</option>
                      {purohits.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-orange-700 mb-1">Location</label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="">All Locations</option>
                      {locations.map(l => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-orange-700 mb-1">Status</label>
                    <div className="flex items-center gap-2">
                      <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">All Statuses</option>
                        {statuses.map(st => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                      <button
                        onClick={clearFilters}
                        className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                        title="Clear filters"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              </div>
      
              {/* Bookings Table */}
              <div className="overflow-x-auto -mx-4 md:mx-0">
                <div className="inline-block min-w-full px-4 md:px-0">
                  <table className="w-full text-left min-w-[800px]">
                    <thead>
                      <tr className="border-b border-orange-200 bg-orange-50/50">
                        <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900">
                          Booking ID
                        </th>
                        <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900">
                          User Name
                        </th>
                        <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900 hidden md:table-cell">
                          Purohit Name
                        </th>
                        <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900">
                          Service
                        </th>
                        <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900 hidden lg:table-cell">
                          Date & Time
                        </th>
                        <th className="py-3 px-3 md:px-4 text-xs md:text-sm font-semibold text-orange-900 hidden md:table-cell">
                          Location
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
                      {filteredBookings.length === 0 ? (
                        <tr>
                          <td
                            colSpan="8"
                            className="py-8 text-center text-orange-600"
                          >
                            No bookings found
                          </td>
                        </tr>
                      ) : (
                        filteredBookings.map((booking) => (
                          <tr
                            key={booking.id}
                            className="border-b border-orange-100 hover:bg-orange-50/50 transition-colors"
                          >
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-900 font-medium">
                              {booking.bookingId}
                            </td>
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-700">
                              {booking.userName}
                            </td>
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-700 hidden md:table-cell">
                              {booking.purohitName}
                            </td>
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-700">
                              {booking.serviceName}
                            </td>
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-700 hidden lg:table-cell">
                              <div className="flex items-center gap-1">
                                <FaCalendarAlt className="text-xs text-orange-400" />
                                {booking.dateTime}
                              </div>
                            </td>
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm text-orange-700 hidden md:table-cell">
                              <div className="flex items-center gap-1">
                                <FaMapMarkerAlt className="text-xs text-orange-400" />
                                {booking.location}
                              </div>
                            </td>
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                booking.bookingStatus === 'confirmed' 
                                  ? 'bg-green-100 text-green-800'
                                  : booking.bookingStatus === 'pending'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {booking.bookingStatus}
                              </span>
                            </td>
                            <td className="py-3 px-3 md:px-4 text-xs md:text-sm">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => handleViewBooking(booking)}
                                  className="p-1.5 rounded-md text-orange-600 hover:bg-orange-100 transition-colors"
                                  aria-label="View booking"
                                  title="View"
                                >
                                  <FaEye className="text-sm" />
                                </button>
                                <button
                                  onClick={() => handleEditBooking(booking)}
                                  className="p-1.5 rounded-md text-orange-600 hover:bg-orange-100 transition-colors"
                                  aria-label="Edit booking"
                                  title="Edit"
                                >
                                  <FaEdit className="text-sm" />
                                </button>
                                <button
                                  onClick={() => handleDeleteBooking(booking)}
                                  className="p-1.5 rounded-md text-red-600 hover:bg-red-100 transition-colors"
                                  aria-label="Delete booking"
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
                  Showing {filteredBookings.length} of {bookings.length} bookings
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
                    Are you sure you want to delete booking "{bookingToDelete?.bookingId}"? This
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

            {/* Booking Detail Modal */}
            {showBookingDetail && selectedBooking && createPortal(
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
                      Booking Details
                    </h3>
                    <button
                      onClick={closeBookingDetail}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <FaTimes className="text-lg" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-orange-800 mb-1">
                          Booking ID
                        </label>
                        <p className="text-orange-900 font-medium">
                          {selectedBooking.bookingId}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-orange-800 mb-1">
                          User Name
                        </label>
                        <p className="text-orange-900 font-medium">
                          {selectedBooking.userName}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-orange-800 mb-1">
                          Purohit Name
                        </label>
                        <p className="text-orange-900 font-medium">
                          {selectedBooking.purohitName}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-orange-800 mb-1">
                          Service Name
                        </label>
                        <p className="text-orange-900 font-medium">
                          {selectedBooking.serviceName}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-orange-800 mb-1">
                          Date & Time
                        </label>
                        <p className="text-orange-900 font-medium flex items-center gap-2">
                          <FaCalendarAlt className="text-orange-400" />
                          {selectedBooking.dateTime}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-orange-800 mb-1">
                          Location
                        </label>
                        <p className="text-orange-900 font-medium flex items-center gap-2">
                          <FaMapMarkerAlt className="text-orange-400" />
                          {selectedBooking.location}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-orange-800 mb-1">
                          Status
                        </label>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          selectedBooking.bookingStatus === 'confirmed' 
                            ? 'bg-green-100 text-green-800'
                            : selectedBooking.bookingStatus === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : selectedBooking.bookingStatus === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {selectedBooking.bookingStatus}
                        </span>
                      </div>
                      {selectedBooking.notes && (
                        <div>
                          <label className="block text-sm font-medium text-orange-800 mb-1">
                            Notes
                          </label>
                          <p className="text-orange-900 font-medium">
                            {selectedBooking.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={closeBookingDetail}
                      className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>,
              document.body
            )}

            {/* Download Modal */}
            {showDownloadModal && createPortal(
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
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-orange-900">
                      Download Bookings Report
                    </h3>
                    <button
                      onClick={() => setShowDownloadModal(false)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <FaTimes className="text-lg" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-orange-800 mb-1">
                        From Date
                      </label>
                      <input
                        type="date"
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                        className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-orange-800 mb-1">
                        To Date
                      </label>
                      <input
                        type="date"
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                        className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div className="text-xs text-orange-600">
                      Leave dates empty to download all bookings
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-3">
                    <button
                      onClick={() => setShowDownloadModal(false)}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDownloadPDF}
                      className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center gap-2"
                    >
                      <FaDownload className="text-sm" />
                      Download
                    </button>
                  </div>
                </div>
              </div>,
              document.body
            )}

            <BookingsEdit
              isOpen={showEditModal}
              booking={editingBooking}
              onClose={() => setShowEditModal(false)}
              onSave={handleSaveBooking}
            />
    </div>
  );
}

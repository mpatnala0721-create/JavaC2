// BookingDetail page
import React from "react";
import { createPortal } from "react-dom";
import { FaTimes, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function BookingDetail({ booking, isOpen, onClose }) {
  if (!isOpen || !booking) return null;

  return createPortal(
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
            onClick={onClose}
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
                {booking.bookingId}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">
                User Name
              </label>
              <p className="text-orange-900 font-medium">
                {booking.userName}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">
                Purohit Name
              </label>
              <p className="text-orange-900 font-medium">
                {booking.purohitName}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">
                Service Name
              </label>
              <p className="text-orange-900 font-medium">
                {booking.serviceName}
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
                {booking.dateTime}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">
                Location
              </label>
              <p className="text-orange-900 font-medium flex items-center gap-2">
                <FaMapMarkerAlt className="text-orange-400" />
                {booking.location}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">
                Status
              </label>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                booking.bookingStatus === 'confirmed' 
                  ? 'bg-green-100 text-green-800'
                  : booking.bookingStatus === 'pending'
                  ? 'bg-yellow-100 text-yellow-800'
                  : booking.bookingStatus === 'completed'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {booking.bookingStatus}
              </span>
            </div>
            {booking.notes && (
              <div>
                <label className="block text-sm font-medium text-orange-800 mb-1">
                  Notes
                </label>
                <p className="text-orange-900 font-medium">
                  {booking.notes}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
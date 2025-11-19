import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { FaTimes, FaCheck } from "react-icons/fa";

export default function BookingsEdit({ booking, isOpen, onClose, onSave }) {
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    if (booking) {
      setEditForm({ ...booking });
    }
  }, [booking]);

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    onSave(editForm);
    onClose();
  };

  const handleCancel = () => {
    setEditForm({ ...booking });
    onClose();
  };

  if (!isOpen || !booking) return null;

  return createPortal(
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]" 
      style={{
        position: 'fixed !important',
        top: '0 !important',
        left: '0 !important',
        right: '0 !important',
        bottom: '0 !important',
        width: '100vw !important',
        height: '100vh !important',
        margin: '0 !important',
        padding: '0 !important'
      }}
    >
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-orange-900">Edit Booking</h3>
          <button
            onClick={handleCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">Booking ID</label>
              <input
                type="text"
                value={editForm.bookingId || ''}
                onChange={(e) => handleInputChange('bookingId', e.target.value)}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-50"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">User Name</label>
              <input
                type="text"
                value={editForm.userName || ''}
                onChange={(e) => handleInputChange('userName', e.target.value)}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">Purohit Name</label>
              <input
                type="text"
                value={editForm.purohitName || ''}
                onChange={(e) => handleInputChange('purohitName', e.target.value)}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">Service Name</label>
              <select
                value={editForm.serviceName || ''}
                onChange={(e) => handleInputChange('serviceName', e.target.value)}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">Select Service</option>
                <option value="Homam">Homam</option>
                <option value="Puja">Puja</option>
                <option value="Havan">Havan</option>
                <option value="Wedding">Wedding</option>
                <option value="Griha Pravesh">Griha Pravesh</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">Date & Time</label>
              <input
                type="text"
                value={editForm.dateTime || ''}
                onChange={(e) => handleInputChange('dateTime', e.target.value)}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="e.g., 2025-11-20 10:00 AM"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">Location</label>
              <input
                type="text"
                value={editForm.location || ''}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Enter city/location"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">Booking Status</label>
              <select
                value={editForm.bookingStatus || 'pending'}
                onChange={(e) => handleInputChange('bookingStatus', e.target.value)}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-800 mb-1">Notes</label>
              <textarea
                value={editForm.notes || ''}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Additional notes or requirements..."
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center gap-2"
          >
            <FaCheck className="text-sm" />
            Save Changes
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

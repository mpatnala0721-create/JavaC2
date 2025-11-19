// ServiceTypeSettings component
import React, { useState } from "react";
// import { useEffect } from "react"; // Uncomment when implementing initial data load
import { createPortal } from "react-dom";
import { FaTrash, FaEye, FaPlus, FaTimes, FaEdit } from "react-icons/fa";
import { useServiceTypeContext } from "../../contexts/ServiceTypeContext";

export default function ServiceTypeSettings(props) {
  const { setSuccess } = props;
  // setError is reserved for future error handling (used in commented API integration code)
  // const { setError } = props; // Uncomment when implementing error notifications
  const { serviceTypes, setServiceTypes } = useServiceTypeContext();
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [showEditCategoryModal, setShowEditCategoryModal] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [selectedServiceType, setSelectedServiceType] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [editingServiceTypeId, setEditingServiceTypeId] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);

  // TODO: API Integration - Load Initial Data
  // Uncomment and use this when API is ready:
  // import { getAllServiceTypes } from '../../services/serviceTypeService';
  // 
  // useEffect(() => {
  //   const loadServiceTypes = async () => {
  //     try {
  //       const response = await getAllServiceTypes();
  //       setServiceTypes(response);
  //     } catch (error) {
  //       console.error("Error loading service types:", error);
  //       // if (setError) setError("Failed to load service types. Please refresh the page.");
  //     }
  //   };
  //   loadServiceTypes();
  // }, []);

  // TODO: API Integration - Create/Update Service Type
  // API Call for Create: POST /api/service-types
  // API Call for Update: PUT /api/service-types/:id
  // Payload: { name: string }
  // Response: { id, serviceId, name, categories: [] }
  const handleAddServiceType = () => {
    if (!serviceName.trim()) {
      alert("Please enter a service type name");
      return;
    }

    if (editingServiceTypeId) {
      // Update existing service type
      setServiceTypes(prev => prev.map(type => 
        type.id === editingServiceTypeId
          ? { ...type, name: serviceName.trim() }
          : type
      ));
      // TODO: API Integration - Update Service Type
      // Uncomment and use this when API is ready:
      // import { updateServiceType } from '../../services/serviceTypeService';
      // await updateServiceType(editingServiceTypeId, { name: serviceName.trim() });
      if (setSuccess) setSuccess("Service type updated successfully");
    } else {
      // Generate sequential service ID for new service type
      setServiceTypes(prev => {
        // Find the highest existing service ID number
        let maxNumber = 0;
        prev.forEach(service => {
          if (service.serviceId) {
            const match = service.serviceId.match(/SRV-(\d+)/);
            if (match) {
              const num = parseInt(match[1], 10);
              if (num > maxNumber) {
                maxNumber = num;
              }
            }
          }
        });
        
        // Generate next sequential number
        const nextNumber = maxNumber + 1;
        const serviceId = `SRV-${String(nextNumber).padStart(2, '0')}`;

        const newServiceType = {
          id: Date.now(),
          serviceId: serviceId,
          name: serviceName.trim(),
          categories: []
        };

        // TODO: API Integration - Create Service Type
        // Uncomment and use this when API is ready:
        // import { createServiceType } from '../../services/serviceTypeService';
        // const response = await createServiceType({ name: serviceName.trim() });
        // setServiceTypes(prev => [...prev, response]);
        if (setSuccess) setSuccess("Service type created successfully");

        return [...prev, newServiceType];
      });
    }

    setServiceName("");
    setEditingServiceTypeId(null);
    setShowModal(false);
  };

  // TODO: API Integration - Update Service Type
  // API Call: PUT /api/service-types/:id
  // Payload: { name: string }
  // Response: { id, serviceId, name, categories: [] }
  const handleEditServiceType = (serviceType) => {
    setEditingServiceTypeId(serviceType.id);
    setServiceName(serviceType.name);
    setShowModal(true);
  };

  // TODO: API Integration - Delete Service Type
  // API Call: DELETE /api/service-types/:id
  // Response: { success: boolean, message: string }
  const handleDeleteServiceType = (id) => {
    if (window.confirm("Are you sure you want to delete this service type?")) {
      // TODO: API Integration - Delete Service Type
      // Uncomment and use this when API is ready:
      // import { deleteServiceType } from '../../services/serviceTypeService';
      // await deleteServiceType(id);
      // Then update local state
      
      setServiceTypes(prev => prev.filter(type => type.id !== id));
      if (setSuccess) setSuccess("Service type deleted successfully");
    }
  };

  // TODO: API Integration - View Service Type Details
  // API Call: GET /api/service-types/:id (with nested categories)
  // Response: { id, serviceId, name, categories: [{ id, categoryId, name, serviceTypeId }] }
  const handleViewServiceType = (serviceType) => {
    // TODO: API Integration - View Service Type
    // Uncomment and use this when API is ready:
    // import { getServiceTypeById } from '../../services/serviceTypeService';
    // const response = await getServiceTypeById(serviceType.id);
    // setSelectedServiceType(response);
    
    setSelectedServiceType(serviceType);
    setShowViewModal(true);
  };

  const handleAddCategory = (serviceType) => {
    setSelectedServiceType(serviceType);
    setCategoryName("");
    setShowAddCategoryModal(true);
  };

  // TODO: API Integration - Create/Update Category
  // API Call for Create: POST /api/service-types/:serviceTypeId/categories
  // API Call for Update: PUT /api/service-types/:serviceTypeId/categories/:categoryId
  // Payload: { name: string }
  // Response: { id, categoryId, name, serviceTypeId }
  const handleSaveCategory = () => {
    if (!categoryName.trim()) {
      alert("Please enter a category name");
      return;
    }

    if (editingCategory) {
      // Update existing category
      setServiceTypes(prev => prev.map(type => {
        if (type.id === selectedServiceType.id) {
          return {
            ...type,
            categories: (type.categories || []).map(cat =>
              cat.id === editingCategory.id
                ? { ...cat, name: categoryName.trim() }
                : cat
            )
          };
        }
        return type;
      }));
      // TODO: API Integration - Update Category
      // Uncomment and use this when API is ready:
      // import { updateCategory } from '../../services/serviceTypeService';
      // await updateCategory(selectedServiceType.id, editingCategory.id, { name: categoryName.trim() });
      if (setSuccess) setSuccess("Category updated successfully");
      
      setCategoryName("");
      setEditingCategory(null);
      setShowEditCategoryModal(false);
      setShowAddCategoryModal(false);
      setSelectedServiceType(null);
    } else {
      // Generate sequential category ID for new category
      const generateCategoryId = (existingCategories) => {
        let maxNumber = 0;
        if (existingCategories && existingCategories.length > 0) {
          existingCategories.forEach(category => {
            if (category.categoryId) {
              const match = category.categoryId.match(/CAT-(\d+)/);
              if (match) {
                const num = parseInt(match[1], 10);
                if (num > maxNumber) {
                  maxNumber = num;
                }
              }
            }
          });
        }
        const nextNumber = maxNumber + 1;
        return `CAT-${String(nextNumber).padStart(2, '0')}`;
      };

      setServiceTypes(prev => prev.map(type => {
        if (type.id === selectedServiceType.id) {
          const categoryId = generateCategoryId(type.categories || []);
          const newCategory = {
            id: Date.now(),
            categoryId: categoryId,
            name: categoryName.trim(),
            serviceTypeId: type.id
          };

          // TODO: API Integration - Create Category
          // Uncomment and use this when API is ready:
          // import { createCategory } from '../../services/serviceTypeService';
          // const response = await createCategory(type.id, { name: categoryName.trim() });
          // Then update local state with response
          if (setSuccess) setSuccess("Category created successfully");

          return { ...type, categories: [...(type.categories || []), newCategory] };
        }
        return type;
      }));

      setCategoryName("");
      setShowAddCategoryModal(false);
      setSelectedServiceType(null);
    }
  };

  // TODO: API Integration - Update Category
  // API Call: PUT /api/service-types/:serviceTypeId/categories/:categoryId
  // Payload: { name: string }
  // Response: { id, categoryId, name, serviceTypeId }
  const handleEditCategory = (serviceType, category) => {
    setSelectedServiceType(serviceType);
    setEditingCategory(category);
    setCategoryName(category.name);
    setShowEditCategoryModal(true);
  };

  // TODO: API Integration - Delete Category
  // API Call: DELETE /api/service-types/:serviceTypeId/categories/:categoryId
  // Response: { success: boolean, message: string }
  const handleDeleteCategory = (serviceType, category) => {
    if (window.confirm(`Are you sure you want to delete category "${category.name}"?`)) {
      // TODO: API Integration - Delete Category
      // Uncomment and use this when API is ready:
      // import { deleteCategory } from '../../services/serviceTypeService';
      // await deleteCategory(serviceType.id, category.id);
      
      setServiceTypes(prev => prev.map(type => 
        type.id === serviceType.id
          ? { ...type, categories: (type.categories || []).filter(cat => cat.id !== category.id) }
          : type
      ));
      
      // Update selectedServiceType to reflect the deletion
      const updated = serviceTypes.find(t => t.id === serviceType.id);
      if (updated) {
        setSelectedServiceType({
          ...updated,
          categories: (updated.categories || []).filter(cat => cat.id !== category.id)
        });
      }
      if (setSuccess) setSuccess("Category deleted successfully");
    }
  };

  // TODO: API Integration - Create Category (Add Another)
  // API Call: POST /api/service-types/:serviceTypeId/categories
  // Payload: { name: string }
  // Response: { id, categoryId, name, serviceTypeId }
  const handleAddAnotherCategory = () => {
    if (!categoryName.trim()) {
      alert("Please enter a category name");
      return;
    }

    // Generate sequential category ID
    const generateCategoryId = (existingCategories) => {
      let maxNumber = 0;
      if (existingCategories && existingCategories.length > 0) {
        existingCategories.forEach(category => {
          if (category.categoryId) {
            const match = category.categoryId.match(/CAT-(\d+)/);
            if (match) {
              const num = parseInt(match[1], 10);
              if (num > maxNumber) {
                maxNumber = num;
              }
            }
          }
        });
      }
      const nextNumber = maxNumber + 1;
      return `CAT-${String(nextNumber).padStart(2, '0')}`;
    };

    setServiceTypes(prev => prev.map(type => {
      if (type.id === selectedServiceType.id) {
        const categoryId = generateCategoryId(type.categories || []);
        const newCategory = {
          id: Date.now(),
          categoryId: categoryId,
          name: categoryName.trim(),
          serviceTypeId: type.id
        };

        // TODO: API Integration - Create Category (Add Another)
        // Uncomment and use this when API is ready:
        // import { createCategory } from '../../services/serviceTypeService';
        // const response = await createCategory(type.id, { name: categoryName.trim() });
        // Then update local state with response

        const updatedType = { ...type, categories: [...(type.categories || []), newCategory] };
        // Update selectedServiceType to reflect the new category
        setSelectedServiceType(updatedType);
        return updatedType;
      }
      return type;
    }));

    // Clear input and keep modal open
    setCategoryName("");
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setServiceName("");
    setEditingServiceTypeId(null);
  };

  const handleCloseViewModal = () => {
    setShowViewModal(false);
    setSelectedServiceType(null);
  };

  const handleCloseAddCategoryModal = () => {
    setShowAddCategoryModal(false);
    setShowEditCategoryModal(false);
    setCategoryName("");
    setSelectedServiceType(null);
    setEditingCategory(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg md:text-xl font-semibold text-orange-900">Service Types</h3>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm md:text-base font-medium transition-colors"
        >
          Service Type
        </button>
      </div>

      {/* Service Types List */}
      {serviceTypes.length === 0 ? (
        <p className="text-sm md:text-base text-orange-700">No service types added yet. Click "Service Type" button to add one.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-orange-200 bg-orange-50/50">
                <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">Service ID</th>
                <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">Service Name</th>
                <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {serviceTypes.map((serviceType) => (
                <tr key={serviceType.id} className="border-b border-orange-100 hover:bg-orange-50/50 transition-colors">
                  <td className="py-3 px-4 text-xs md:text-sm text-orange-900 font-medium">
                    {serviceType.serviceId || `SRV-${serviceType.id.toString().slice(-6)}`}
                  </td>
                  <td className="py-3 px-4 text-xs md:text-sm text-orange-900 font-medium">
                    {serviceType.name}
                  </td>
                  <td className="py-3 px-4 text-xs md:text-sm">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleViewServiceType(serviceType)}
                        className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-xs hover:bg-blue-700 transition-colors flex items-center gap-1"
                        aria-label="View service type"
                        title="View"
                      >
                        <FaEye className="text-xs" />
                        View
                      </button>
                      <button
                        onClick={() => handleEditServiceType(serviceType)}
                        className="px-3 py-1.5 rounded-md bg-orange-600 text-white text-xs hover:bg-orange-700 transition-colors flex items-center gap-1"
                        aria-label="Edit service type"
                        title="Edit"
                      >
                        <FaEdit className="text-xs" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleAddCategory(serviceType)}
                        className="px-3 py-1.5 rounded-md bg-green-600 text-white text-xs hover:bg-green-700 transition-colors flex items-center gap-1"
                        aria-label="Add category"
                        title="Add Category"
                      >
                        <FaPlus className="text-xs" />
                        Add Category
                      </button>
                      <button
                        onClick={() => handleDeleteServiceType(serviceType.id)}
                        className="p-1.5 rounded-md text-red-600 hover:bg-red-100 transition-colors"
                        aria-label="Delete service type"
                        title="Delete"
                      >
                        <FaTrash className="text-sm" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Service Type Modal */}
      {showModal && createPortal(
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
          onClick={handleCloseModal}
        >
          <div 
            className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-orange-900">
                {editingServiceTypeId ? "Edit Service Type" : "Add Service Type"}
              </h3>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-orange-800 mb-1">
                Service Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter service type name"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white text-orange-900 placeholder-orange-400"
                autoFocus
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddServiceType}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* View Service Type Modal */}
      {showViewModal && createPortal(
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
          onClick={handleCloseViewModal}
        >
          <div 
            className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-orange-900">Service Type Details</h3>
              <button
                onClick={handleCloseViewModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            {selectedServiceType && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-orange-800 mb-1">Service ID</label>
                    <p className="text-orange-900 font-medium">{selectedServiceType.serviceId || `SRV-${selectedServiceType.id.toString().slice(-6)}`}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-800 mb-1">Service Name</label>
                    <p className="text-orange-900 font-medium">{selectedServiceType.name}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-orange-800 mb-1">Categories</label>
                    {selectedServiceType.categories && selectedServiceType.categories.length > 0 ? (
                      <ul className="space-y-2">
                        {selectedServiceType.categories.map((category) => (
                          <li key={category.id} className="text-sm text-orange-900 bg-orange-50 px-3 py-2 rounded flex items-center justify-between">
                            <span>
                              <span className="font-semibold">{category.categoryId || `CAT-${String(category.id).slice(-2)}`}:</span> {category.name}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  handleCloseViewModal();
                                  handleEditCategory(selectedServiceType, category);
                                }}
                                className="p-1 rounded-md text-orange-600 hover:bg-orange-100 transition-colors"
                                aria-label="Edit category"
                                title="Edit"
                              >
                                <FaEdit className="text-xs" />
                              </button>
                              <button
                                onClick={() => handleDeleteCategory(selectedServiceType, category)}
                                className="p-1 rounded-md text-red-600 hover:bg-red-100 transition-colors"
                                aria-label="Delete category"
                                title="Delete"
                              >
                                <FaTrash className="text-xs" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-orange-600">No categories added yet</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                onClick={handleCloseViewModal}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Add Category Modal */}
      {showAddCategoryModal && createPortal(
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
          onClick={handleCloseAddCategoryModal}
        >
          <div 
            className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-orange-900">Add Category</h3>
              <button
                onClick={handleCloseAddCategoryModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            {selectedServiceType && (
              <div>
                <p className="text-sm text-orange-700 mb-4">
                  Adding category to: <span className="font-semibold text-orange-900">{selectedServiceType.name}</span>
                </p>
                
                {/* Show existing categories */}
                {selectedServiceType.categories && selectedServiceType.categories.length > 0 && (
                  <div className="mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <p className="text-xs font-medium text-orange-800 mb-2">Existing Categories:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedServiceType.categories.map((category) => (
                        <span 
                          key={category.id} 
                          className="inline-block px-3 py-1 bg-white text-orange-900 text-xs rounded-md border border-orange-200"
                        >
                          {category.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter category name"
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && categoryName.trim()) {
                        handleAddAnotherCategory();
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white text-orange-900 placeholder-orange-400"
                    autoFocus
                  />
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={handleCloseAddCategoryModal}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAnotherCategory}
                disabled={!categoryName.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Another
              </button>
              <button
                onClick={handleSaveCategory}
                disabled={!categoryName.trim()}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Edit Category Modal */}
      {showEditCategoryModal && createPortal(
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
          onClick={handleCloseAddCategoryModal}
        >
          <div 
            className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-orange-900">Edit Category</h3>
              <button
                onClick={handleCloseAddCategoryModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>

            {selectedServiceType && editingCategory && (
              <div>
                <p className="text-sm text-orange-700 mb-4">
                  Editing category in: <span className="font-semibold text-orange-900">{selectedServiceType.name}</span>
                </p>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter category name"
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white text-orange-900 placeholder-orange-400"
                    autoFocus
                  />
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={handleCloseAddCategoryModal}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                disabled={!categoryName.trim()}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}


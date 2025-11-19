import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { FaPlus, FaTimes, FaTrash, FaEye, FaEdit } from "react-icons/fa";
import { useServiceTypeContext } from "../../contexts/ServiceTypeContext";

const ServicesAndRituals = () => {
  const { serviceTypes } = useServiceTypeContext();
  const [services, setServices] = useState(() => {
    // Load from localStorage on mount (for persistence)
    const storedServices = localStorage.getItem("bmp_services");
    if (storedServices) {
      try {
        return JSON.parse(storedServices);
      } catch (error) {
        console.error("Error loading services from localStorage:", error);
        return [];
      }
    }
    return [];
  });
  const [showModal, setShowModal] = useState(false);
  const [selectedServiceTypeId, setSelectedServiceTypeId] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [availableCategories, setAvailableCategories] = useState([]);
  const [serviceName, setServiceName] = useState("");
  const [description, setDescription] = useState("");
  // eslint-disable-next-line no-unused-vars
  const [imageFile, setImageFile] = useState(null); // Used in API integration (see TODO comments)
  const [imagePreview, setImagePreview] = useState(null);
  const [duration, setDuration] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [samagriItems, setSamagriItems] = useState([""]);

  // Save to localStorage whenever services change
  useEffect(() => {
    if (services.length > 0 || localStorage.getItem("bmp_services")) {
      localStorage.setItem("bmp_services", JSON.stringify(services));
    }
  }, [services]);

  // Update available categories when service type changes
  useEffect(() => {
    if (selectedServiceTypeId) {
      const selectedServiceType = serviceTypes.find(
        (st) => st.id.toString() === selectedServiceTypeId
      );
      if (selectedServiceType && selectedServiceType.categories) {
        setAvailableCategories(selectedServiceType.categories);
      } else {
        setAvailableCategories([]);
      }
      // Reset category selection when service type changes
      setSelectedCategoryId("");
    } else {
      setAvailableCategories([]);
      setSelectedCategoryId("");
    }
  }, [selectedServiceTypeId, serviceTypes]);

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedServiceTypeId("");
    setSelectedCategoryId("");
    setAvailableCategories([]);
    setServiceName("");
    setDescription("");
    setImageFile(null);
    setImagePreview(null);
    setDuration("");
    setMinPrice("");
    setMaxPrice("");
    setSamagriItems([""]);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleAddSamagriItem = () => {
    setSamagriItems([...samagriItems, ""]);
  };

  const handleRemoveSamagriItem = (index) => {
    setSamagriItems(samagriItems.filter((_, i) => i !== index));
  };

  const handleSamagriItemChange = (index, value) => {
    const updated = [...samagriItems];
    updated[index] = value;
    setSamagriItems(updated);
  };

  const handleSave = () => {
    if (!selectedServiceTypeId) {
      alert("Please select a service type");
      return;
    }
    if (!selectedCategoryId) {
      alert("Please select a category");
      return;
    }
    if (!serviceName.trim()) {
      alert("Please enter a service name");
      return;
    }
    if (!description.trim()) {
      alert("Please enter a description");
      return;
    }
    if (
      !duration.trim() ||
      isNaN(parseFloat(duration)) ||
      parseFloat(duration) <= 0
    ) {
      alert("Please enter a valid duration in hours");
      return;
    }
    if (
      !minPrice.trim() ||
      isNaN(parseFloat(minPrice)) ||
      parseFloat(minPrice) < 0
    ) {
      alert("Please enter a valid minimum price");
      return;
    }
    if (
      !maxPrice.trim() ||
      isNaN(parseFloat(maxPrice)) ||
      parseFloat(maxPrice) < 0
    ) {
      alert("Please enter a valid maximum price");
      return;
    }
    if (parseFloat(minPrice) > parseFloat(maxPrice)) {
      alert("Minimum price cannot be greater than maximum price");
      return;
    }
    if (
      samagriItems.length === 0 ||
      samagriItems.every((item) => !item.trim())
    ) {
      alert("Please add at least one required samagri item");
      return;
    }

    // TODO: API Integration - Create Service
    // API Call: POST /api/services
    // Payload: {
    //   serviceTypeId: number,
    //   categoryId: number,
    //   serviceName: string,
    //   description: string,
    //   image: File (optional),
    //   duration: number (in hours),
    //   minPrice: number,
    //   maxPrice: number,
    //   requiredSamagri: string[]
    // }
    // Response: { id, serviceId, serviceTypeId, categoryId, serviceName, description, imageUrl, duration, minPrice, maxPrice, requiredSamagri, ...otherFields }
    // const createService = async () => {
    //   try {
    //     const formData = new FormData();
    //     formData.append('serviceTypeId', parseInt(selectedServiceTypeId));
    //     formData.append('categoryId', parseInt(selectedCategoryId));
    //     formData.append('serviceName', serviceName.trim());
    //     formData.append('description', description.trim());
    //     formData.append('duration', parseFloat(duration));
    //     formData.append('minPrice', parseFloat(minPrice));
    //     formData.append('maxPrice', parseFloat(maxPrice));
    //     formData.append('requiredSamagri', JSON.stringify(samagriItems.filter(item => item.trim())));
    //     if (imageFile) {
    //       formData.append('image', imageFile);
    //     }
    //
    //     const response = await serviceService.createService(formData);
    //     // Handle success
    //     handleCloseModal();
    //   } catch (error) {
    //     console.error("Error creating service:", error);
    //   }
    // };
    // createService();

    // Get service type and category names for display
    const selectedServiceType = serviceTypes.find(
      (st) => st.id.toString() === selectedServiceTypeId
    );
    const selectedCategory = availableCategories.find(
      (cat) => cat.id.toString() === selectedCategoryId
    );

    // Generate service ID (sequential)
    let maxNumber = 0;
    services.forEach((service) => {
      if (service.serviceId) {
        const match = service.serviceId.match(/SVC-(\d+)/);
        if (match) {
          const num = parseInt(match[1], 10);
          if (num > maxNumber) {
            maxNumber = num;
          }
        }
      }
    });
    const nextNumber = maxNumber + 1;
    const serviceId = `SVC-${String(nextNumber).padStart(2, "0")}`;

    // Create service object to store
    const newService = {
      id: Date.now(),
      serviceId: serviceId,
      serviceTypeId: parseInt(selectedServiceTypeId),
      serviceTypeName: selectedServiceType ? selectedServiceType.name : "",
      serviceTypeServiceId: selectedServiceType
        ? selectedServiceType.serviceId
        : "",
      categoryId: parseInt(selectedCategoryId),
      categoryName: selectedCategory ? selectedCategory.name : "",
      categoryCategoryId: selectedCategory ? selectedCategory.categoryId : "",
      serviceName: serviceName.trim(),
      description: description.trim(),
      imageUrl: imagePreview || null, // Store preview URL for now (in production, this would be the uploaded image URL from imageFile)
      duration: parseFloat(duration),
      minPrice: parseFloat(minPrice),
      maxPrice: parseFloat(maxPrice),
      requiredSamagri: samagriItems.filter((item) => item.trim()),
      createdAt: new Date().toISOString(),
    };

    // TODO: API Integration - Create Service
    // Uncomment and use this when API is ready:
    // import { createService } from '../../services/serviceService';
    //
    // try {
    //   const formData = new FormData();
    //   formData.append('serviceTypeId', parseInt(selectedServiceTypeId));
    //   formData.append('categoryId', parseInt(selectedCategoryId));
    //   formData.append('serviceName', serviceName.trim());
    //   formData.append('description', description.trim());
    //   formData.append('duration', parseFloat(duration));
    //   formData.append('minPrice', parseFloat(minPrice));
    //   formData.append('maxPrice', parseFloat(maxPrice));
    //   formData.append('requiredSamagri', JSON.stringify(samagriItems.filter(item => item.trim())));
    //   if (imageFile) {
    //     formData.append('image', imageFile);
    //   }
    //
    //   const response = await createService(formData);
    //   setServices(prev => [...prev, response]);
    //   handleCloseModal();
    // } catch (error) {
    //   console.error("Error creating service:", error);
    //   alert("Failed to create service. Please try again.");
    //   return;
    // }

    // For now, store in local state (remove when API is integrated)
    setServices((prev) => [...prev, newService]);

    handleCloseModal();
  };

  return (
    <div className="space-y-4 md:space-y-6 w-full max-w-full overflow-x-hidden">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-orange-900">
            Services & Rituals
          </h1>
          <p className="text-xs md:text-sm text-orange-800">
            Manage all services and rituals in the platform
          </p>
        </div>
      </header>

      <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/80 backdrop-blur-md shadow-md">
        <div className="flex items-center justify-end mb-4">
          <button
            onClick={handleOpenModal}
            className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center gap-2"
          >
            <FaPlus className="text-sm" />
            Add Service
          </button>
        </div>

        {/* Services Table */}
        {services.length === 0 ? (
          <p className="text-sm md:text-base text-orange-700 text-center py-8">
            No services added yet. Click "Add Service" button to add one.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[1000px]">
              <thead>
                <tr className="border-b border-orange-200 bg-orange-50/50">
                  <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Service ID
                  </th>
                  <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Service Name
                  </th>
                  <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Service Type
                  </th>
                  <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Category
                  </th>
                  <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Duration
                  </th>
                  <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900">
                    Price Range
                  </th>
                  <th className="py-3 px-4 text-xs md:text-sm font-semibold text-orange-900 text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr
                    key={service.id}
                    className="border-b border-orange-100 hover:bg-orange-50/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-xs md:text-sm text-orange-900 font-medium">
                      {service.serviceId}
                    </td>
                    <td className="py-3 px-4 text-xs md:text-sm text-orange-900">
                      <div className="flex items-center gap-2">
                        {service.imageUrl && (
                          <img
                            src={service.imageUrl}
                            alt={service.serviceName}
                            className="w-8 h-8 rounded object-cover border border-orange-200"
                          />
                        )}
                        <span>{service.serviceName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs md:text-sm text-orange-700">
                      {service.serviceTypeServiceId} - {service.serviceTypeName}
                    </td>
                    <td className="py-3 px-4 text-xs md:text-sm text-orange-700">
                      {service.categoryCategoryId} - {service.categoryName}
                    </td>
                    <td className="py-3 px-4 text-xs md:text-sm text-orange-700">
                      {service.duration} hrs
                    </td>
                    <td className="py-3 px-4 text-xs md:text-sm text-orange-700">
                      ₹{service.minPrice} - ₹{service.maxPrice}
                    </td>
                    <td className="py-3 px-4 text-xs md:text-sm">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            // TODO: API Integration - View Service
                            // API Call: GET /api/services/:id
                            // Open view modal with service details
                            // handleViewService(service);
                          }}
                          className="p-1.5 rounded-md text-blue-600 hover:bg-blue-100 transition-colors"
                          aria-label="View service"
                          title="View"
                        >
                          <FaEye className="text-sm" />
                        </button>
                        <button
                          onClick={() => {
                            // TODO: API Integration - Edit Service
                            // API Call: GET /api/services/:id (to load data)
                            // Open edit modal with pre-filled form
                            // handleEditService(service);
                          }}
                          className="p-1.5 rounded-md text-orange-600 hover:bg-orange-100 transition-colors"
                          aria-label="Edit service"
                          title="Edit"
                        >
                          <FaEdit className="text-sm" />
                        </button>
                        <button
                          onClick={async () => {
                            if (
                              window.confirm(
                                `Are you sure you want to delete "${service.serviceName}"?`
                              )
                            ) {
                              // TODO: API Integration - Delete Service
                              // Uncomment and use this when API is ready:
                              // import { deleteService } from '../../services/serviceService';
                              //
                              // try {
                              //   await deleteService(service.id);
                              //   setServices(prev => prev.filter(s => s.id !== service.id));
                              // } catch (error) {
                              //   console.error("Error deleting service:", error);
                              //   alert("Failed to delete service. Please try again.");
                              //   return;
                              // }

                              // For now, delete from local state (remove when API is integrated)
                              setServices((prev) =>
                                prev.filter((s) => s.id !== service.id)
                              );
                            }
                          }}
                          className="p-1.5 rounded-md text-red-600 hover:bg-red-100 transition-colors"
                          aria-label="Delete service"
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
      </div>

      {/* Add Service Modal */}
      {showModal &&
        createPortal(
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100vw",
              height: "100vh",
              zIndex: 9999,
            }}
            onClick={handleCloseModal}
          >
            <div
              className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-orange-900">
                  Add Service
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close"
                >
                  <FaTimes className="text-lg" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Service Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedServiceTypeId}
                    onChange={(e) => setSelectedServiceTypeId(e.target.value)}
                    className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900"
                  >
                    <option value="">Select Service Type</option>
                    {serviceTypes.map((serviceType) => (
                      <option key={serviceType.id} value={serviceType.id}>
                        {serviceType.serviceId} - {serviceType.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedCategoryId}
                    onChange={(e) => setSelectedCategoryId(e.target.value)}
                    disabled={
                      !selectedServiceTypeId || availableCategories.length === 0
                    }
                    className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="">
                      {!selectedServiceTypeId
                        ? "Select Service Type first"
                        : availableCategories.length === 0
                        ? "No categories available"
                        : "Select Category"}
                    </option>
                    {availableCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.categoryId} - {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Service Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter service name"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    placeholder="Enter service description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Image (Optional)
                  </label>
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-md border border-orange-200"
                      />
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                        aria-label="Remove image"
                      >
                        <FaTimes className="text-xs" />
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-orange-300 rounded-md p-4 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="cursor-pointer text-orange-600 hover:text-orange-700"
                      >
                        Click to upload image
                      </label>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Duration (in hours) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Enter duration in hours"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    min="0"
                    step="0.5"
                    className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-orange-800 mb-1">
                      Minimum Price <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      placeholder="Min price"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-800 mb-1">
                      Maximum Price <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      placeholder="Max price"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">
                    Required Samagri <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-2">
                    {samagriItems.map((item, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          placeholder={`Samagri item ${index + 1}`}
                          value={item}
                          onChange={(e) =>
                            handleSamagriItemChange(index, e.target.value)
                          }
                          className="flex-1 px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white text-orange-900 placeholder-orange-400"
                        />
                        {samagriItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveSamagriItem(index)}
                            className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                            aria-label="Remove item"
                          >
                            <FaTrash className="text-sm" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddSamagriItem}
                      className="w-full px-3 py-2 border-2 border-dashed border-orange-300 text-orange-600 rounded-md hover:bg-orange-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <FaPlus className="text-sm" />
                      Add Samagri Item
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={
                    !selectedServiceTypeId ||
                    !selectedCategoryId ||
                    !serviceName.trim() ||
                    !description.trim() ||
                    !duration.trim() ||
                    !minPrice.trim() ||
                    !maxPrice.trim() ||
                    samagriItems.length === 0 ||
                    samagriItems.every((item) => !item.trim())
                  }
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
};

export default ServicesAndRituals;

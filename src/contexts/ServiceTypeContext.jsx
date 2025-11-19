import { createContext, useState, useContext, useEffect } from "react";

const ServiceTypeContext = createContext();

export const ServiceTypeProvider = ({ children }) => {
  const [serviceTypes, setServiceTypes] = useState([]);

  // TODO: API Integration - Load Initial Data
  // API Call: GET /api/service-types (with nested categories)
  // Response: [{ id, serviceId, name, categories: [{ id, categoryId, name, serviceTypeId }] }]
  useEffect(() => {
    // Load from localStorage on mount (for persistence)
    const storedServiceTypes = localStorage.getItem('bmp_serviceTypes');
    if (storedServiceTypes) {
      try {
        setServiceTypes(JSON.parse(storedServiceTypes));
      } catch (error) {
        console.error('Error loading service types from localStorage:', error);
      }
    }

    // TODO: API Integration - Load Initial Data
    // Uncomment and use this when API is ready:
    // import { getAllServiceTypes } from '../services/serviceTypeService';
    // 
    // const loadServiceTypes = async () => {
    //   try {
    //     const response = await getAllServiceTypes();
    //     setServiceTypes(response);
    //   } catch (error) {
    //     console.error("Error loading service types:", error);
    //   }
    // };
    // loadServiceTypes();
  }, []);

  // Save to localStorage whenever serviceTypes change
  useEffect(() => {
    if (serviceTypes.length > 0 || localStorage.getItem('bmp_serviceTypes')) {
      localStorage.setItem('bmp_serviceTypes', JSON.stringify(serviceTypes));
    }
  }, [serviceTypes]);

  const updateServiceTypes = (newServiceTypes) => {
    if (typeof newServiceTypes === 'function') {
      setServiceTypes(newServiceTypes);
    } else {
      setServiceTypes(newServiceTypes);
    }
  };

  const addServiceType = (serviceType) => {
    setServiceTypes(prev => [...prev, serviceType]);
  };

  const updateServiceType = (id, updatedServiceType) => {
    setServiceTypes(prev => prev.map(type => 
      type.id === id ? updatedServiceType : type
    ));
  };

  const deleteServiceType = (id) => {
    setServiceTypes(prev => prev.filter(type => type.id !== id));
  };

  return (
    <ServiceTypeContext.Provider 
      value={{ 
        serviceTypes, 
        setServiceTypes: updateServiceTypes,
        addServiceType,
        updateServiceType,
        deleteServiceType
      }}
    >
      {children}
    </ServiceTypeContext.Provider>
  );
};

export const useServiceTypeContext = () => useContext(ServiceTypeContext);


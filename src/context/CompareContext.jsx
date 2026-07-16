import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState(() => {
    const saved = localStorage.getItem('estatehub_compare');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('estatehub_compare', JSON.stringify(compareList));
  }, [compareList]);

  const addToCompare = (propertyId) => {
    const id = Number(propertyId);
    if (compareList.length >= 4) {
      toast.error("You can compare up to 4 properties only.");
      return;
    }
    if (!compareList.includes(id)) {
      setCompareList(prev => [...prev, id]);
    }
  };

  const removeFromCompare = (propertyId) => {
    const id = Number(propertyId);
    setCompareList(prev => prev.filter(item => item !== id));
  };

  const isInCompare = (propertyId) => compareList.includes(Number(propertyId));

  return (
    <CompareContext.Provider value={{ compareList, addToCompare, removeFromCompare, isInCompare }}>
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => useContext(CompareContext);

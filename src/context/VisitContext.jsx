import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const VisitContext = createContext();

export const VisitProvider = ({ children }) => {
  const [visits, setVisits] = useState(() => {
    const saved = localStorage.getItem('estatehub_visits');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('estatehub_visits', JSON.stringify(visits));
  }, [visits]);

  const scheduleVisit = (visitData) => {
    const newVisit = {
      id: Date.now(),
      status: 'Pending',
      ...visitData
    };
    setVisits(prev => [newVisit, ...prev]);
    toast.success('Visit scheduled successfully!');
  };

  const cancelVisit = (id) => {
    setVisits(prev => prev.filter(v => v.id !== id));
    toast.error('Visit cancelled');
  };

  return (
    <VisitContext.Provider value={{ visits, scheduleVisit, cancelVisit }}>
      {children}
    </VisitContext.Provider>
  );
};

export const useVisits = () => useContext(VisitContext);

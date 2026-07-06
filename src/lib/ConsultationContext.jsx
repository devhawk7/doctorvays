import React, { createContext, useContext, useMemo, useState } from "react";

const ConsultationContext = createContext(null);

export function ConsultationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetService, setPresetService] = useState("");

  const value = useMemo(
    () => ({
      isOpen,
      presetService,
      openConsultation: (serviceId = "") => {
        setPresetService(serviceId);
        setIsOpen(true);
      },
      closeConsultation: () => setIsOpen(false),
    }),
    [isOpen, presetService]
  );

  return <ConsultationContext.Provider value={value}>{children}</ConsultationContext.Provider>;
}

export function useConsultation() {
  return useContext(ConsultationContext);
}

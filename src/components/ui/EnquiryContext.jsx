"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import EnquiryModal from "./EnquiryModal";

const EnquiryContext = createContext({ openEnquiry: () => {} });

export function useEnquiry() {
  return useContext(EnquiryContext);
}

export function EnquiryProvider({ children }) {
  const [state, setState] = useState({ open: false, plan: "" });

  const openEnquiry = useCallback(
    (plan = "") => setState({ open: true, plan }),
    [],
  );
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const value = useMemo(() => ({ openEnquiry }), [openEnquiry]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal open={state.open} plan={state.plan} onClose={close} />
    </EnquiryContext.Provider>
  );
}

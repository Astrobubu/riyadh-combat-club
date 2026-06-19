"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import BookingModal from "./BookingModal";
import ScheduleModal from "./ScheduleModal";
import type { BookingPrefill, ModalContextValue } from "./modalTypes";

const ModalContext = createContext<ModalContextValue | null>(null);

export function useModals() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModals must be used inside ModalProvider");
  }
  return context;
}

export default function ModalProvider({ children }: { children: React.ReactNode }) {
  const [scheduleBranch, setScheduleBranch] = useState<string | undefined>();
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>();
  const [bookingOpen, setBookingOpen] = useState(false);

  const openSchedule = useCallback((branchId?: string) => {
    setScheduleBranch(branchId);
    setScheduleOpen(true);
  }, []);

  const openBooking = useCallback((prefill?: BookingPrefill) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  }, []);

  const closeModals = useCallback(() => {
    setScheduleOpen(false);
    setBookingOpen(false);
  }, []);

  useEffect(() => {
    if (!scheduleOpen && !bookingOpen) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [scheduleOpen, bookingOpen]);

  const value = useMemo(
    () => ({ openSchedule, openBooking, closeModals }),
    [openSchedule, openBooking, closeModals]
  );

  return (
    <ModalContext.Provider value={value}>
      {children}
      <ScheduleModal
        open={scheduleOpen}
        branchId={scheduleBranch}
        onClose={() => setScheduleOpen(false)}
        onBook={(prefill) => {
          setScheduleOpen(false);
          openBooking(prefill);
        }}
      />
      <BookingModal
        open={bookingOpen}
        prefill={bookingPrefill}
        onClose={() => setBookingOpen(false)}
      />
    </ModalContext.Provider>
  );
}

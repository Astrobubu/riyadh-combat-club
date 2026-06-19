export type BookingPrefill = {
  branchId?: string;
  className?: string;
  day?: string;
  time?: string;
  scheduleTitle?: string;
  coach?: string;
  level?: string;
};

export type ModalContextValue = {
  openSchedule: (branchId?: string) => void;
  openBooking: (prefill?: BookingPrefill) => void;
  closeModals: () => void;
};

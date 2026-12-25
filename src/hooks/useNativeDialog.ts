import { useCallback, useEffect, useRef } from "react";
import type { MouseEvent as ReactMouseEvent, RefObject } from "react";

/**
 * Native <dialog> keeps focus inside, returns focus on close and handles Escape.
 * State is only mirrored so the React trigger remains the source of truth.
 */
export function useNativeDialog(
  open: boolean,
  onClose?: () => void
): {
  dialogRef: RefObject<HTMLDialogElement | null>;
  closeDialog: () => void;
  handleBackdropClick: (event: ReactMouseEvent<HTMLDialogElement>) => void;
} {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const handleClose = () => onClose?.();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const closeDialog = useCallback(() => {
    if (dialogRef.current?.open) dialogRef.current.close();
  }, []);

  const handleBackdropClick = useCallback((event: ReactMouseEvent<HTMLDialogElement>) => {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (outside) dialog.close();
  }, []);

  return { dialogRef, closeDialog, handleBackdropClick };
}

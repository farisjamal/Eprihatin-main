import { ReactNode } from "react";
import { X } from "lucide-react";
import { useOverlay } from "../../hooks/useOverlay";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const SIZE_MAP = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal({ isOpen, onClose, title, children, footer, size = "md" }: ModalProps) {
  useOverlay(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      style={{ background: "rgba(15,23,42,0.5)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className={`w-full ${SIZE_MAP[size]} max-h-[90dvh] flex flex-col glass-panel modal-sheet`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 sm:px-6 py-3 sm:py-4 flex-shrink-0"
          style={{
            background: "rgba(248,249,251,0.8)",
            borderBottom: "1px solid rgba(226,232,240,0.6)",
            borderRadius: "16px 16px 0 0",
          }}
        >
          <h2 id="modal-title" className="text-[#0F172A] font-semibold text-base pb-0 mb-0" style={{ fontWeight: 700 }}>{title}</h2>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="w-11 h-11 -mr-3 flex items-center justify-center flex-shrink-0 text-[#64748B] hover:text-[#0F172A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6">{children}</div>

        {/* Footer */}
        {footer && (
          <div
            className="modal-footer flex flex-wrap items-center justify-end gap-3 px-5 sm:px-6 py-4 flex-shrink-0"
            style={{ borderTop: "1px solid rgba(226,232,240,0.6)" }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

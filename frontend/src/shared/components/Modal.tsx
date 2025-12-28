import React from "react";

type ModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
};

export const Modal: React.FC<React.PropsWithChildren<ModalProps>> = ({
  open,
  title,
  onClose,
  children
}) => {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15,23,42,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 40
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: 16,
          padding: 20,
          minWidth: 360,
          maxWidth: 640
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>{title}</h2>
          <button onClick={onClose}>✕</button>
        </div>
        <div style={{ marginTop: 12 }}>{children}</div>
      </div>
    </div>
  );
};

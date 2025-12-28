import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({ children, ...rest }) => {
  return (
    <button
      {...rest}
      style={{
        borderRadius: 999,
        padding: "8px 14px",
        border: "none",
        background: "#2563eb",
        color: "white",
        fontSize: 13,
        cursor: "pointer"
      }}
    >
      {children}
    </button>
  );
};

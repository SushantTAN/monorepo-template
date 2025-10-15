import * as React from "react";

export const Button = ({
  className = "",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      {...props}
      className={
        "px-4 py-2 rounded-xl font-medium shadow-sm hover:shadow transition bg-red-400" +
        " text-white" + className
      }
    >
      {children}
    </button>
  );
};

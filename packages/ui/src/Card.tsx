import * as React from "react";

export const Card = ({ className = "", children }: React.PropsWithChildren<{ className?: string }>) => {
  return (
    <div className={"rounded-2xl border p-6 bg-white/80 " + className}>
      {children}
    </div>
  );
};

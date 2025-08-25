import React from "react";

export default function Section({
  children,
  className = "",
  container = true,
}: React.PropsWithChildren<{ className?: string; container?: boolean }>) {
  return (
    <section className={className}>
      <div className={container ? "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" : ""}>
        {children}
      </div>
    </section>
  );
}

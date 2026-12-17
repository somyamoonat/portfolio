import React, { ElementType } from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: ElementType;
  children: React.ReactNode;
  className?: string;
  size?: "content" | "prose" | "full";
}

export function Container({
  as: Component = "div",
  children,
  className = "",
  size = "content",
  ...props
}: ContainerProps) {
  const sizeClasses = {
    content: "max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12",
    prose: "max-w-3xl mx-auto px-4 sm:px-6",
    full: "w-full px-5 sm:px-8 lg:px-12",
  };

  return (
    <Component
      className={`${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

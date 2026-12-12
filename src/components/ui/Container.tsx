import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
};

export function Container({
  as: Tag = "div",
  className = "",
  children,
  id,
}: ContainerProps) {
  return (
    <Tag id={id} className={`mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Tag>
  );
}

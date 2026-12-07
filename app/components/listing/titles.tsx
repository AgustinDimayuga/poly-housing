import type { ReactNode } from "react";

type TitleProps = {
  children: ReactNode;
  address: string;
};

export default function Title({ children, address }: TitleProps) {
  return (
    <div>
      <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1] font-medium tracking-[-0.035em]">
        {children}
      </h1>
      <p className="mt-3 text-muted">{address}</p>
    </div>
  );
}

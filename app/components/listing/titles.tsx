<<<<<<< HEAD
    import type { ReactNode} from "react";

    type TitleProps =  {
        children:ReactNode
        address : string;

    }

    export default function Title({children, address} : TitleProps){

    return (
        <div>

            <h1 className="text-3xl font-bold font-inter text-signup-title-green">{children}</h1>
            <p className=" text-under-input mt-3">{address}</p>

        </div>
    )


    }
=======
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
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068

import { ReactNode } from "react"

type BubbleVariant = "Message" | "Review"

type Bubble_text = {
    children:ReactNode
    variant:BubbleVariant
    rating?: number
    reviews?: number
}

const variantClasses: Record<BubbleVariant, string > = {
<<<<<<< HEAD

    Message: " inline-block text-poly-green-dark p-2 rounded-2xl font-bold bg-mini-labels text-sm ",
    Review : " inline-block text-poly-green-dark p-2 rounded-2xl font-bold bg-mini-labels text-sm "


}
=======
    Message: "inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-ink ring-1 ring-line ring-inset",
    Review: "inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-white"
}

>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
export default function Bubble_text(
    {children, variant, rating=0,reviews=0}:Bubble_text){

    return(
<<<<<<< HEAD
        <div className=" ">
            {variant === "Review" ? (
                <p className={variantClasses[variant]}>
                    {rating} ★ {reviews} reviews
=======
        <div>
            {variant === "Review" ? (
                <p className={variantClasses[variant]}>
                    <span className="text-accent">★</span> {rating} · {reviews} reviews
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
                </p>
            ) :  (
                <p className={variantClasses[variant]}>
                    {children}
                </p>
            )}
        </div>
    )
<<<<<<< HEAD


=======
>>>>>>> 0b03238028a5d5a9d71ddd6e09b0a0b897422068
}

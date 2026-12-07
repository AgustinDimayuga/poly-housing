import { ReactNode } from "react"

type BubbleVariant = "Message" | "Review"

type Bubble_text = {
    children:ReactNode
    variant:BubbleVariant
    rating?: number
    reviews?: number
}

const variantClasses: Record<BubbleVariant, string > = {
    Message: "inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-ink ring-1 ring-line ring-inset",
    Review: "inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-white"
}

export default function Bubble_text(
    {children, variant, rating=0,reviews=0}:Bubble_text){

    return(
        <div>
            {variant === "Review" ? (
                <p className={variantClasses[variant]}>
                    <span className="text-accent">★</span> {rating} · {reviews} reviews
                </p>
            ) :  (
                <p className={variantClasses[variant]}>
                    {children}
                </p>
            )}
        </div>
    )
}

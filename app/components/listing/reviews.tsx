import type { ReactNode } from "react"

type ResidentReview = {
    id: string
    name: string
    residency: string
    rating: number
    title?: string
    comment: string
    budget?: string
    advice?: string
}

export type ListingReviewsProps = {
    averageRating: number
    reviewCount: number
    reviews: ResidentReview[]
    action?: ReactNode
    note?: string
}

export default function ListingReviews({
    averageRating,
    reviewCount,
    reviews,
    action,
    note,
}: ListingReviewsProps) {
    return (
        <section aria-labelledby="listing-reviews-title" className="surface p-6 md:p-8">
            <h2 id="listing-reviews-title" className="scroll-mt-24 text-2xl font-medium tracking-tight">What residents say</h2>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
                {reviewCount > 0 && <div aria-label={`${averageRating.toFixed(1)} out of 5 stars`} className="flex items-center gap-2">
                    <span className="text-4xl font-medium tracking-tight">{averageRating.toFixed(1)}</span>
                    <span aria-hidden="true" className="relative inline-block text-2xl tracking-wider leading-none text-line">
                        ★★★★★
                        <span className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-accent" style={{ width: `${Math.min(5, Math.max(0, averageRating)) / 5 * 100}%` }}>
                            ★★★★★
                        </span>
                    </span>
                </div>}
                <div className="flex flex-wrap items-center gap-4">
                    <p className="text-sm text-muted">{reviewCount} resident {reviewCount === 1 ? "review" : "reviews"}</p>
                    {action}
                </div>
            </div>

            <div className="mt-6 space-y-3">
                {reviews.length === 0 ? (
                    <p className="text-sm text-muted">No resident reviews yet.</p>
                ) : reviews.map(({ id, name, residency, rating, title, comment, budget, advice }) => (
                    <article key={id} className="rounded-[1.25rem] bg-paper p-5 text-sm">
                        <div className="flex items-baseline justify-between gap-4">
                            <h3 className="font-medium">{name}</h3>
                            <p aria-label={`${rating.toFixed(1)} out of 5 stars`} className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs font-medium">
                                <span aria-hidden="true"><span className="text-accent">★</span> {rating.toFixed(1)}</span>
                            </p>
                        </div>
                        <p className="mt-1 text-xs text-muted">{residency}</p>
                        {title && <h4 className="mt-3 font-medium">{title}</h4>}
                        <p className="mt-3 whitespace-pre-line leading-relaxed">{comment}</p>
                        {budget && <p className="mt-2 whitespace-pre-line"><strong>Budget</strong> · {budget}</p>}
                        {advice && <p className="mt-2 whitespace-pre-line"><strong>Advice</strong> · {advice}</p>}
                    </article>
                ))}
            </div>

            {note && <p className="mt-6 text-xs leading-relaxed text-muted">{note}</p>}
        </section>
    )
}

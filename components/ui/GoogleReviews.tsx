import { Star } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { GOOGLE_REVIEWS } from "@/lib/constants";

type GoogleReviewsProps = {
  className?: string;
};

/**
 * Case « Avis Google » : note et nombre d'avis (saisis dans `GOOGLE_REVIEWS`),
 * avec un lien vers la fiche et un lien direct pour laisser un avis.
 * Pas de widget tiers : aucun cookie, aucun script externe.
 */
export default function GoogleReviews({ className = "" }: GoogleReviewsProps) {
  const { rating, count, reviewUrl, profileUrl } = GOOGLE_REVIEWS;
  const hasReviews = count > 0;
  const ratingLabel = rating.toFixed(1).replace(".", ",");
  const filledStars = Math.round(rating);

  return (
    <Reveal className={className}>
      <div className="flex flex-col items-center gap-6 rounded-card border border-line/70 bg-white p-7 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-2.5 sm:items-start">
          <p className="font-display text-[0.8125rem] font-medium tracking-[0.18em] text-accent uppercase">
            Avis Google
          </p>

          {hasReviews ? (
            <>
              <div className="flex items-center gap-3">
                <span className="font-display text-[2.25rem] leading-none font-bold text-ink">
                  {ratingLabel}
                </span>
                <span className="flex gap-0.5 text-amber-400" aria-hidden>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < filledStars ? "fill-current" : "text-line"}
                    />
                  ))}
                </span>
              </div>
              <p className="text-sm text-muted">
                {count} avis · LIFTPURDY Coaching
              </p>
              <span className="sr-only">
                Note de {ratingLabel} sur 5 sur Google, {count} avis.
              </span>
            </>
          ) : (
            <p className="text-[0.9375rem] text-muted">
              Tu as été coaché par LIFTPURDY ? Ton avis compte.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          {hasReviews ? (
            <Button href={profileUrl} variant="outline-dark">
              Voir les avis
            </Button>
          ) : null}
          <Button href={reviewUrl}>Laisser un avis</Button>
        </div>
      </div>
    </Reveal>
  );
}

import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, reviewCount, size = 14 }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4;

  return (
    <div className="inline-flex items-center gap-1">
      <div className="flex items-center gap-0.5" aria-label={`Rating ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= fullStars || (star === fullStars + 1 && hasHalf);
          return (
            <Star
              key={star}
              size={size}
              className={isFilled ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'}
            />
          );
        })}
      </div>
      {reviewCount !== undefined && (
        <span className="text-xs text-gray-500 ml-0.5">({reviewCount})</span>
      )}
    </div>
  );
}


import React from "react";

interface StarRatingProps {
  rating: string;
  onChange: (rating: string) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onChange }) => {
  const handleRatingChange = (newRating: string) => {
    onChange(newRating);
  };

  const createStars = () => {
    const stars = [];
    let currentRating = parseFloat(rating);

    // Crear estrellas llenas, medias y vacías
    for (let i = 0; i < 5; i++) {
      if (currentRating >= i + 1) {
        stars.push(
          <span
            key={i}
            className="fullStar"
            onClick={() => handleRatingChange((i + 1).toString())}
          >
            ★
          </span>
        );
      } else if (currentRating >= i + 0.5) {
        stars.push(
          <span
            key={i}
            className="halfStar"
            onClick={() => handleRatingChange((i + 0.5).toString())}
          >
            ★
          </span>
        );
      } else {
        stars.push(
          <span
            key={i}
            className="emptyStar"
            onClick={() => handleRatingChange(i.toString())}
          >
            ★
          </span>
        );
      }
    }
    return stars;
  };

  return <div className="starRating">{createStars()}</div>;
};

export default StarRating;

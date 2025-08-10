import React, { useState } from "react";
import styles from "../../assets/page.module.css";

interface StarRatingProps {
  rating: number;
  onChange: (rating: string) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onChange }) => {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const handleClick = (value: number) => {
    onChange(value.toString());
  };

  const handleMouseEnter = (index: number) => {
    setHoveredRating(index);
  };

  const handleMouseLeave = () => {
    setHoveredRating(null);
  };

  return (
    <div className={styles.starRatingWrapper}>
      {Array.from({ length: 5 }, (_, index) => {
        const starIndex = index + 1;
        const isHovered = hoveredRating !== null && starIndex <= hoveredRating;
        const isActive = hoveredRating === null && starIndex <= rating;

        return (
          <span
            key={starIndex}
            className={`${styles.star} ${isHovered || isActive ? styles.active : ""}`}
            onMouseEnter={() => handleMouseEnter(starIndex)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleClick(starIndex)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;

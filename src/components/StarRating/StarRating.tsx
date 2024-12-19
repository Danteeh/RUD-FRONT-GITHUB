import React, { useState } from "react";
import styles from "../../assets/page.module.css";

interface StarRatingProps {
  rating: string;
  onChange: (rating: string) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onChange }) => {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  
  const handleRatingChange = (value: number) => {
    onChange(value.toString());
  };

  const handleMouseEnter = (index: number) => {
    setHoveredRating(index); // Cada estrella representa un múltiplo de 10
  };

  const handleMouseLeave = () => {
    setHoveredRating(null);
  };

  return (
    <div className={styles.starRating}>
      {Array.from({ length: 5 }, (_, index) => {
        const starIndex = index + 1;
        const isHovered = hoveredRating !== null && starIndex <= hoveredRating;
        const isActive = hoveredRating === null && starIndex <= parseInt(rating, 10);

        return (
          <span
            key={starIndex}
            className={`${styles.star} ${isHovered || isActive ? styles.active : ""}`}
            onMouseEnter={() => handleMouseEnter(starIndex)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleRatingChange(starIndex)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;
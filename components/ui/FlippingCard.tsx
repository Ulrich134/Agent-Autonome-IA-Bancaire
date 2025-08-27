import React from 'react';

interface FlippingCardProps {
  isFlipped: boolean;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
}

const FlippingCard: React.FC<FlippingCardProps> = ({ isFlipped, frontContent, backContent }) => {
  return (
    <div className="perspective-container w-full h-56">
      <div className={`card-inner ${isFlipped ? 'flipped' : ''}`}>
        <div className="card-front">
          {frontContent}
        </div>
        <div className="card-back">
          {backContent}
        </div>
      </div>
    </div>
  );
};

export default FlippingCard;

import { Star } from 'lucide-react';
import React from 'react';

interface TestimonialCardProps {
  testimonial: {
    id: number;
    rating: number;
    comment: string;
    name: string;
    designation: string;
    Image: string;
  };
}

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
const renderStars = (count: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          size={18}
          className={`${
            i < count
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="bg-white border rounded-xl shadow-md p-6 hover:shadow-lg transition">
      {/* Rating (e.g., stars) */}
       <div className="mb-3 flex">{renderStars(testimonial.rating)}</div>

      {/* Comment */}
      <p className="text-gray-600 italic mb-5 leading-relaxed">
        “{testimonial.comment}”
      </p>

      {/* Author Info */}
      <div className="grid grid-cols-[60px_auto] items-center gap-4">
        {/* Image */}
        <img
          src={testimonial.Image}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-blue-500"
        />

        {/* Name + Designation */}
        <div>
          <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
          <span className="text-sm text-gray-500">{testimonial.designation}</span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;

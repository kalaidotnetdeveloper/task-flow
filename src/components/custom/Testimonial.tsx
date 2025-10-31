import React from 'react'

import { testimonials } from '@/data/tetimonialData'
import TestimonialCard from './TestimonialCard'

const Testimonial: React.FC = () => {
  return (
    <section className="bg-muted/40 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 text-center">
        <div className="space-y-4">
         
          <h2 className="text-5xl">
           Loved by teams worldwide
          </h2>
          <p className="text-lg text-gray-600">
See what our customers have to say
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
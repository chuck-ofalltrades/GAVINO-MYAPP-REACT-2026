import { useEffect, useState } from "react";

const testimonials = [
  {
    image: "/testimonials-1.webp",
    name: "Sarah Johnson",
    role: "Marketing Director, TechCorp",
    quote:
      "The team delivered our project ahead of schedule with exceptional quality. Our online sales increased by 120% within three months!",
  },
  {
    image: "/testimonials-2.webp",
    name: "Michael Chen",
    role: "CEO, StartupHub",
    quote:
      "From design to deployment, their attention to detail was impressive. They became true partners in our digital transformation journey.",
  },
  {
    image: "/testimonials-3.webp",
    name: "Emma Rodriguez",
    role: "CMO, GrowthSolutions",
    quote:
      "Their SEO strategy tripled our organic traffic in 6 months. We've seen a dramatic improvement in lead quality and conversion rates.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const item = testimonials[current];

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <h2 className="title text-center">Client Testimonials</h2>

        <div className="max-w-3xl mx-auto">
          <div className="testimonialItem">
            <img src={item.image} alt={item.name} />
            <p>"{item.quote}"</p>
            <h6>{item.name}</h6>
            <small>{item.role}</small>
          </div>

          <div className="relative">
            <div className="absolute bottom-40 -left-5 -translate-y-1/2 z-30">
              <button
                onClick={prevSlide}
                className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer flex items-center justify-center"
                aria-label="Previous testimonial"
                type="button"
              >
                &lt;
              </button>
            </div>

            <div className="absolute bottom-40 -right-5 -translate-y-1/2 z-30">
              <button
                onClick={nextSlide}
                className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer flex items-center justify-center"
                aria-label="Next testimonial"
                type="button"
              >
                &gt;
              </button>
            </div>

            <div className="tns-nav">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={index === current ? "tns-nav-active" : ""}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
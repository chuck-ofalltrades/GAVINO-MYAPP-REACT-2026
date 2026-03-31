const services = [
  {
    image: "/card-icon-web-development.webp",
    title: "Web Development",
    description:
      "Custom websites built with modern frameworks like Next.js and React for optimal performance.",
    linkText: "View Packages →",
  },
  {
    image: "/card-icon-ui-ux-design.webp",
    title: "UI/UX Design",
    description:
      "Beautiful interfaces designed to convert visitors with strategic user experience flows.",
    linkText: "See Portfolio →",
  },
  {
    image: "/card-icon-seo-optimization.webp",
    title: "SEO Optimization",
    description:
      "Increase your visibility on search engines with our data-driven SEO strategies.",
    linkText: "Get Audit →",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="title">Our Web Services</h2>
          <p>Professional solutions tailored to boost your online presence</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="card">
              <img src={service.image} alt={service.title} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#">{service.linkText}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
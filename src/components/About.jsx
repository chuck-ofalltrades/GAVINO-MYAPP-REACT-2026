function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2563eb"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 mt-1"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

const points = [
  "10+ years combined industry experience",
  "50+ successful projects delivered",
  "Client-focused approach with 24/7 support",
];

export default function About() {
  return (
    <section id="about" className="py-12 md:py-20">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
          <img
            className="rounded-xl shadow-md object-cover"
            src="/about-home.webp"
            alt="Two people working together"
          />

          <div>
            <h2 className="title">About Our Company</h2>
            <p className="mb-6">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable
              results.
            </p>

            <ul>
              {points.map((point) => (
                <li key={point}>
                  <CheckIcon />
                  <p>{point}</p>
                </li>
              ))}
            </ul>

            <a href="#" className="btn btn--blue">
              Learn more About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
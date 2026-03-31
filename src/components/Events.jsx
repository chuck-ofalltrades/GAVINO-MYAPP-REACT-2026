import { useState } from "react";

const tabs = {
  upcoming: [
    {
      title: "Digital Transformation Webinar - March 15, 2026",
      text: "Learn the latest strategies in digital transformation for businesses of all sizes.",
    },
    {
      title: "UI/UX Workshop – April 10, 2026",
      text: "Hands-on session for creating user-friendly web interfaces.",
    },
    {
      title: "SEO Strategy Bootcamp – May 5, 2026",
      text: "Master the latest SEO techniques to boost online visibility.",
    },
  ],
  past: [
    {
      title: "StartupHub Launch Event – Jan 2026",
      text: "Showcased our latest project success stories with live demos.",
    },
    {
      title: "TechCorp Annual Meetup – Feb 2026",
      text: "Shared insights on web development and marketing strategies.",
    },
    {
      title: "SEO Optimization Seminar – Dec 2025",
      text: "Educational session on improving search engine performance.",
    },
  ],
  features: [
    {
      title: "AI-Powered Analytics Webinar – March 2026",
      text: "Exclusive session on integrating AI into business analytics.",
    },
    {
      title: "Client Success Spotlight – Jan 2026",
      text: "Celebrating our clients’ digital achievements with interactive demos.",
    },
  ],
};

export default function Events() {
  const [activeTab, setActiveTab] = useState("upcoming");

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <div className="max-w-200 mx-auto">
          <h2 className="title text-center">Events</h2>

          <div className="flex gap-5 justify-center bg-blue-500 p-5 text-white rounded-3xl mb-10 flex-wrap">
            <button
              type="button"
              className={`eventTab ${activeTab === "upcoming" ? "active" : ""}`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </button>
            <button
              type="button"
              className={`eventTab ${activeTab === "past" ? "active" : ""}`}
              onClick={() => setActiveTab("past")}
            >
              Past
            </button>
            <button
              type="button"
              className={`eventTab ${activeTab === "features" ? "active" : ""}`}
              onClick={() => setActiveTab("features")}
            >
              Features
            </button>
          </div>

          <div className="eventItem active">
            <div className="eventItemWrap">
              {tabs[activeTab].map((event) => (
                <div key={event.title} className="eventCard">
                  <h5>{event.title}</h5>
                  <p>{event.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { upcomingClasses, formatDate, formatPrice } from "@/lib/classes";

const faqs = [
  {
    q: "What does the class include?",
    a: "One full day of instructor-led training covering all ServSafe® Manager Certification topics, plus a ServSafe® exam voucher so you can take the proctored exam immediately after class.",
  },
  {
    q: "What score do I need to pass?",
    a: "You need a score of 75% or higher on the ServSafe® Manager exam to earn your certification.",
  },
  {
    q: "How long is the certification valid?",
    a: "ServSafe® Manager Certification is valid for 5 years from the date you pass the exam.",
  },
  {
    q: "Do I need any prior experience?",
    a: "No prior food safety experience is required. The class is designed for both new and experienced food service managers.",
  },
  {
    q: "What language is the class taught in?",
    a: "We offer classes in English and Bilingual (English/Spanish). Check the schedule for each class's language.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Full refunds are available up to 7 days before the class date. Within 7 days, you may transfer your registration to a future class.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#003366] to-[#001f44] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-[#C8102E] text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            ServSafe® Certified Training Provider
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            Get Your ServSafe®<br />Manager Certification
          </h1>
          <p className="text-lg md:text-xl text-blue-200 max-w-2xl mx-auto mb-8">
            One-day intensive class with exam voucher included. Taught by experienced instructors in
            the Dallas-Fort Worth area.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/classes"
              className="bg-[#C8102E] hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              Register Now →
            </Link>
            <a
              href="#schedule"
              className="border border-blue-300 hover:bg-blue-800 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              View Schedule
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#C8102E] text-white py-6">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-extrabold">5-Year</div>
            <div className="text-sm text-red-100">Certification Validity</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold">1-Day</div>
            <div className="text-sm text-red-100">Class Format</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold">Exam Included</div>
            <div className="text-sm text-red-100">Voucher Provided</div>
          </div>
        </div>
      </section>

      {/* Upcoming Schedule */}
      <section id="schedule" className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] text-center mb-2">Upcoming Classes</h2>
          <p className="text-gray-500 text-center mb-10">
            Select a date below to reserve your seat.
          </p>
          <div className="grid gap-4">
            {upcomingClasses.map((cls) => (
              <div
                key={cls.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="text-lg font-semibold text-[#003366]">{formatDate(cls.date)}</div>
                  <div className="text-gray-600 mt-1">
                    {cls.time} &middot; {cls.location}
                  </div>
                  <div className="flex gap-3 mt-2 flex-wrap">
                    <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-2 py-0.5">
                      {cls.language}
                    </span>
                    {cls.includesExamVoucher && (
                      <span className="text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-2 py-0.5">
                        Exam Voucher Included
                      </span>
                    )}
                    <span
                      className={`text-xs rounded-full px-2 py-0.5 border ${
                        cls.spotsRemaining <= 5
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-gray-50 text-gray-600 border-gray-200"
                      }`}
                    >
                      {cls.spotsRemaining} spots left
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="text-2xl font-bold text-[#003366]">
                    {formatPrice(cls.priceInCents)}
                  </div>
                  <Link
                    href={`/classes?session=${cls.id}`}
                    className="bg-[#C8102E] hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Register →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Why */}
      <section id="about" className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] text-center mb-10">
            Why Train with SMVE Academy?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎓",
                title: "Expert Instructors",
                desc: "Our certified instructors bring real-world food service management experience to every class.",
              },
              {
                icon: "📋",
                title: "Exam Prep Focused",
                desc: "Every class is structured around the ServSafe® exam format so you walk in confident on test day.",
              },
              {
                icon: "🌎",
                title: "Bilingual Classes",
                desc: "We offer bilingual (English/Spanish) classes to serve our diverse Dallas-Fort Worth community.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-xl bg-gray-50">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-bold text-[#003366] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-[#003366] mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#003366] text-white py-14 px-4 text-center">
        <h2 className="text-3xl font-bold mb-3">Ready to Get Certified?</h2>
        <p className="text-blue-200 mb-6">
          Seats fill up fast. Reserve your spot in the next available class.
        </p>
        <Link
          href="/classes"
          className="bg-[#C8102E] hover:bg-red-700 text-white font-bold py-4 px-10 rounded-lg text-lg inline-block transition-colors"
        >
          Register Now →
        </Link>
      </section>

      <Footer />
    </>
  );
}

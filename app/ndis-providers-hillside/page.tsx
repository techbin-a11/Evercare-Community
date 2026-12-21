import type { Metadata } from "next";
import Link from "next/link";
import "../ndis-providers-melton-south/melton-south.css";

export const metadata: Metadata = {
  title: { absolute: "NDIS Providers in Hillside | EverCare Community Support" },
  description:
    "Looking for NDIS registered providers in Hillside? EverCare offers personalised disability support, nurse-led care, daily living assistance and community participation. Contact us today!",
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const services = [
  { title: "NDIS Personal Care Services in Hillside", image: "1576765608535-5f04d1e3f289",
    text: "We make your daily routines like showering, dressing, grooming, mealtime, etc., easier with our skilled and respectful support team. Just let us know which part of your daily routine you would like to support. We will check your NDIS plan and arrange the services accordingly." },
  { title: "NDIS Home Care and Cleaning Services in Hillside", image: "1581578731548-c64695cc6952",
    text: "Household tasks take time and energy. Our NDIS home care service and cleaning services in Hillside cover all the household tasks like laundry, cleaning, tidying, meal preparation, and many more, so you can stay comfortably in your routine and stay on track with the help of an NDIS plan." },
  { title: "Community Nursing Care NDIS in Hillside", image: "1576091160399-112ba8d25d1d",
    text: "If you are looking for community nursing care services, we are one of the nurse-led NDIS providers. Our service is led by experienced nurses who combine disability support with professional clinical care. During consultation, our team confirms which nursing or healthcare services are available on your plan and serves accordingly." },
  { title: "NDIS Capacity Building in Hillside", image: "1573497620053-ea5300f94f21",
    text: "Capacity building services designed to help NDIS participants work on their skills and achieve long-term goals. Depending on your NDIS plan and needs, we support skill development, therapy support, physio training, and more. We will help you to do more for yourself over time and get greater confidence with every day task." },
  { title: "NDIS Support Coordination in Hillside", image: "1521791136064-7986c2920216",
    text: "The NDIS plan should work for you, not confuse you. If you're confused about your NDIS plan and their service and funding, we provide NDIS support coordination services in which our executive will help you to understand your plan, connect the right support and guide you how to use your funding with confidence." },
];

const reasons = [
  ["Nurse-led experience", "We believe in providing nurse-led care. Our support is led by a registered nurse who has extensive experience in disability care."],
  ["Registered NDIS provider", "We are a registered NDIS provider and make sure to provide a NDIS quality and safe standard in our services."],
  ["24 x 7 support", "We are available 24 x 7. You can contact us whenever you need it, even on weekends, weekdays or after hours."],
  ["Personalised care", "We provide personalised support according to your plan, your goals, and your preferences in your lifestyle."],
  ["Clear communication", "We believe in providing clear communication, including reporting, regular progress updates, your plan, etc."],
];

const steps = [
  ["Get in touch", "Call or WhatsApp us on 0373037203 and let us know which services you want and give your NDIS plan details."],
  ["Check service availability", "According to your requirements and preferences, we will check whether the required support can be arranged in your NDIS plan or not."],
  ["Start your support", "If the service is a suitable match with your plan, we send a dedicated support team to your place. In addition, we keep checking our services and adjust the support."],
];

const areas = ["Hillside", "Taylors Lakes", "Sydenham", "Keilor", "Keilor Downs", "Delahey", "Kings Park", "Albanvale", "Burnside", "Caroline Springs"];

const faqs = [
  ["How can I access NDIS personal care services in Hillside?", "If you want to get personal care services, call on 0373037203 and talk with our executive. We will review your NDIS plan and confirm whether the personal care is funded in your plan or not. If it is included, we will arrange a trained support worker for you."],
  ["How can I check whether house cleaning services are included in my plan?", "If you want to check whether house cleaning services are included in your NDIS plan or not, you can reach out to us. We will help you to understand your plan and what is included in your NDIS plan. If you find that cleaning is included, we can also help you with cleaning, laundry, tidying, and basic home routine task support."],
  ["Who are the best providers in Hillside for nurse-led care?", "If you are looking for the best NDIS provider in Hillside, EverCare Community Support is a standout. We are a nurse-led NDIS registered provider. Hence, every service is led by a registered nurse who has years of experience, especially in disability care."],
  ["Do you support self-managed or plan-managed or NDIS-managed participants in Hillside?", "Yes, we support participants whose plans are in the NDIS managed, plan-managed or self-managed. We will help you to understand your plan and arrange how funding works for each."],
];

const center = { textAlign: "center" as const };

export default function HillsidePage() {
  return (
    <div className="melton-south-page">
      <section className="ms-hero">
        <div className="ms-wrap ms-split">
          <div>
            <h1>NDIS Providers in Hillside | EverCare Community Support</h1>
            <h3 style={{ color: "#fff" }}>NDIS Provider in Hillside: Choose Personal Disability Support</h3>
            <p>Your NDIS support should work around your goals, routines and choices. Evercare Community Support is an NDIS provider in Hillside that works around your needs and plans. Get nurse-led disability support services in Hillside 24 x 7. From personal care and home support to community nursing, our local team is fully NDIS compliant.</p>
            <div className="ms-actions">
              <Link href="/contact" className="ms-btn ms-btn-primary">Start free consultation</Link>
              <a href="tel:0373037203" className="ms-btn ms-btn-light">Call 03 7303 7203</a>
            </div>
          </div>
          <div className="ms-arch">
            <img src={img("1559839734-2b71ea197ec2", 900)} alt="Registered nurse ready to support NDIS participants" />
          </div>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap">
          <h2>NDIS Registered Provider in Hillside: Evercare</h2>
          <p>When you are comparing NDIS providers in Hillside, look at the service list. At Evercare Community Support are focussed on personalised approach. We first understand your preferences, communicate clearly and discuss which support could fit your everyday life according to the NDIS plan. We have 3+ years of experience serving Hillside families with the appropriate NDIS support. All disability support services are delivered by our experienced workers who are led by registered nurses.</p>
          <p>In addition, we meet NDIS specifications, follow the code of conduct and are fully compliant with NDIS laws, rules and regulations. We understand that every NDIS participant&apos;s situation is different. That is why we understand your requirements first and serve you accordingly.</p>
          <p>Choose us as your NDIS provider in Hillside and get respectful care, a flexible schedule, and clear communication with us.</p>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>Comprehensive NDIS Disability Support Services in Hillside</h2>
          <p style={center}>At Evercare Community Support, we understand that every NDIS plan is different; so is every support. Here is the comprehensive NDIS services we provide to Hillside’s NDIS participants.</p>
          {services.map((s) => (
            <article className="ms-service" key={s.title}>
              <img src={img(s.image)} alt={s.title} loading="lazy" />
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap">
          <h2 style={center}>Why Do NDIS Participants Choose Evercare as an NDIS Registered Provider in Hillside?</h2>
          <p style={center}>If you are looking for the best NDIS provider in Hillside, we can stand out. Here is the reason why-</p>
          <div className="ms-reasons">
            {reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>How to Start Our Disability Support Services in Hillside</h2>
          <p style={center}>If you are interested in going with Evercare Community Support services, here is how you can contact us-</p>
          <ol className="ms-steps">
            {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="ms-section ms-dark">
        <div className="ms-wrap">
          <h2>Areas We Serve Around Hillside</h2>
          <p className="ms-lead">Evercare Community Support is based in Melbourne, Victoria, and proudly provides NDIS Hillside support to participants in Hillside and surrounding suburbs. Our service area</p>
          <ul className="ms-areas">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="ms-lead">and nearby communities across the City of Brimbank and City of Melton.</p>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap ms-faq">
          <h2>Frequently Asked Questions</h2>
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>
    </div>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import "./melton-south.css";

export const metadata: Metadata = {
  title: { absolute: "NDIS Provider in Melton South – Get Personalised Care" },
  description:
    "EverCare provides nurse-led NDIS support in Melton South, including personal care, community nursing, home assistance and capacity-building services.",
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const services = [
  { title: "NDIS Personal Care Services", image: "1576765608535-5f04d1e3f289",
    text: "Our NDIS personal care services in Melton South support you with everyday routines like showering, dressing, grooming, toileting, mealtime, mobility, etc. Our nurses deliver these services with dignity and respect. Your health and comfort, our first priority." },
  { title: "NDIS Home Care and Cleaning Services", image: "1581578731548-c64695cc6952",
    text: "To live well at home, you need reliable help. Our NDIS home care services in Melton South ensure your home stays clean and safe for your health and well-being. They cover cleaning, laundry, tidying, and basic home routines like preparing food, so your home remains a place of independence and choice." },
  { title: "NDIS Community Nursing Care", image: "1576091160399-112ba8d25d1d",
    text: "Our community nursing care NDIS Melton South service is led by registered nurses who provide reliable support to people with disabilities, delivering both disability and clinical care. They assess your needs, plan your care, and guide you every step of the way — so you receive the safest, most consistent care possible." },
  { title: "NDIS Capacity Building", image: "1573497620053-ea5300f94f21",
    text: "Our NDIS capacity building Melton South services are focused on making you independent and confident. We cover skill development, therapy support, physio training, and more. With the right training and practical support, we help you build confidence and create a more independent life." },
  { title: "NDIS Support Coordination", image: "1521791136064-7986c2920216",
    text: "Understanding your NDIS plan can feel complicated. Our NDIS support coordination Melton South service makes it easy for you. We help you understand your plan, find the right providers, set up your supports, and use your funding with confidence. From plan review to provider connection, we simplify every step so you can focus on your goals." },
  { title: "Social and Community Activities", image: "1529156069898-49953e39b3ac",
    text: "If you want support to attend social activities, build friendships, and take part in the Melton South community, we can help. We will be with you and guide you every step of the way. From local events to recreational programs, we help you stay connected and live life to the fullest. Our team supports you to build confidence." },
];

const compliance = [
  "NDIS Practice Standards and Quality Indicators",
  "NDIS Code of Conduct",
  "NDIS Worker Screening requirements",
  "Privacy Act 1988 (Cth)",
  "Work Health and Safety legislation",
];

const reasons = [
  ["NDIS registered and compliant", "We are an officially registered NDIS service provider in Melbourne. We serve across Melton South and follow all NDIS compliance requirements."],
  ["Nurse-led care", "Our team is led by registered nurses with extensive experience, especially in disability care."],
  ["24 x 7 support", "We understand the need for NDIS support. That is why we are available 24 x 7. You can contact us any time."],
  ["Goal-focused plans", "Our plans are built around your NDIS goals. We do not provide one-size-fits-all models for all clients."],
  ["Diverse team", "We understand and respect the needs of NDIS participants. Hence, we provide a wide range of diverse teams who are available, from sensitive support to physical support."],
  ["Transparent communication", "We believe in keeping communication transparent with clear reporting, easy contact and easy plans."],
];

const areas = ["Tarneit", "Wyndham Vale", "Rockbank - Mount Cottrell", "Hillside", "Sunbury", "Melton", "Melton West", "Kurunjang", "Brookfield", "Harkness"];

const steps = [
  ["Contact us", "Simply call us or WhatsApp us on 0373037203. We will try to understand your NDIS plan, outline your goals, funding, and the type of support you can access."],
  ["Choose support services", "By understanding your plan, the next step is to choose the right services that match your goals. We provide every service like daily living, personal care, skill development, and help you to decide what you need."],
  ["Your support", "After choosing the service, we will match you with the dedicated support team, and they will begin working towards your goal. We make sure to regularly check what is working and adjust the support if needed."],
];

const faqs = [
  ["How do I find the best NDIS registered provider in Melton South?", "If you're looking for the best NDIS provider, make sure to check whether they are registered with the NDIS Commission, compare local providers, and check their experience and reviews. EverCare Community Support is one of the registered providers in Melton South."],
  ["Are all your NDIS services fully funded by NDIS?", "Most of our services are under the NDIS plan. However, being a leading NDIS provider in Melton South, we will help you to understand which support falls under your plan and how to use your funding."],
  ["Can I get a house cleaning under NDIS?", "Yes. If household tasks like cleaning, etc., are included in your plan, you can get house cleaning services with us. Contact us; we will talk through your plan and recommend you accordingly."],
  ["Do you provide disability support services on weekends too?", "Yes, we provide 24 x 7 disability support services. If you have a flexible schedule across weekends, let us know. We will manage it accordingly."],
  ["Can you help me if my plan is managed by a plan manager?", "Yes, we can help you as a service provider. We can support participants whose plans are NDIS managed, plan managed or self-managed."],
];

function Actions() {
  return (
    <div className="ms-actions">
      <Link href="/contact" className="ms-btn ms-btn-primary">Start free consultation</Link>
      <a href="tel:0373037203" className="ms-btn ms-btn-light">Call 03 7303 7203</a>
    </div>
  );
}

export default function MeltonSouthPage() {
  return (
    <div className="melton-south-page">
      <section className="ms-hero">
        <div className="ms-wrap ms-split">
          <div>
            <h1>NDIS Provider in Melton South – Personalised Disability Support</h1>
            <p>Finding the right support for your health and well-being? Get trusted disability support services in Melton South with us. We are an NDIS-registered provider in Melton South that you can trust for personal care, home care, community nursing, capacity building, and more. We provide 24/7 nursing-led support with a local team close by that is fully NDIS compliant.</p>
            <Actions />
          </div>
          <div className="ms-arch">
            <img src={img("1559839734-2b71ea197ec2", 900)} alt="Registered nurse ready to support NDIS participants" />
            
          </div>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap ms-split">
          <div>
            <h2>Nurse-led NDIS Provider in Melton South - EverCare</h2>
            <p>If you are looking for disability support service in Melton South, EverCare is a registered nurse-led NDIS service provider. We help NDIS participants in Melton South as well as across Melbourne. Our team is led by registered nurses who have extensive experience in disability care. We bring around three years of dedicated experience and are committed to providing the best possible support to you.</p>
            <p>Choosing a professional NDIS registered provider in Melton South gives you additional protection. At EverCare, we meet NDIS specifications, follow the NDIS Code of Conduct and use screened workers only.</p>
          </div>
          <div className="ms-panel">
            <h3>EverCare is a registered NDIS provider that complies with</h3>
            <ul>{compliance.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap" style={{ textAlign: "center" }}>
          <h2>NDIS Disability Support Services in Melton South, We Provide</h2>
          <p className="ms-lead">At EverCare, we provide a wide range of NDIS support so you can get what you need from a provider. However, your NDIS plan and your goals will decide which support we can deliver to you. Here are the services we have available:</p>
          {services.map((s) => (
            <article className="ms-service" key={s.title}>
              <img src={img(s.image)} alt={s.title} loading="lazy" />
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap"  >
          <h2 style={{ textAlign: "center" }} >What Makes Us One of the Best NDIS Providers in Melton South?</h2>
          <p  style={{ textAlign: "center" }} className="ms-lead">Looking for the best NDIS provider Melton South? Here's why participants and families choose EverCare-</p>
          <div className="ms-reasons">
            {reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="ms-section ms-dark">
        <div className="ms-wrap">
          <h2>Areas We Serve Around Melton South</h2>
          <p className="ms-lead">EverCare is situated in Melbourne, Victoria, but we proudly provide NDIS Melton South support and services to participants in Melton South and surrounding suburbs. Our service includes</p>
          <ul className="ms-areas">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="ms-lead">and nearby communities across the City of Melton.</p>
          <p className="ms-lead">We provide the most reliable local support, which is closer to your home. Whether you need support at home, support for participants in local activities or something else, our team is close to you and ready to help.</p>
          <p className="ms-lead">Beyond the area, we also support participants across Melbourne and wider Victoria. If you are confused whether we serve your area or not, simply <Link href="/contact">contact us</Link>.</p>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap">
          <h2 style={{ textAlign: "center" }} >Simple Steps to Access NDIS Support in Melton South</h2>
          <p  style={{ textAlign: "center" }} className="ms-lead">We provide a very simple and straightforward process to start your NDIS services with us.</p>
          <ol className="ms-steps">
            {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap ms-faq">
          <h2>Frequently Asked Questions</h2>
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

    </div>
  );
}
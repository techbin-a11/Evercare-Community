import type { Metadata } from "next";
import Link from "next/link";
import "../ndis-providers-melton-south/melton-south.css";

export const metadata: Metadata = {
  title: { absolute: "NDIS Providers in Wyndham Vale | EverCare" },
  description:
    "Access personalised disability support in Wyndham Vale through EverCare. Our team works with NDIS participants to connect their support needs with suitable services and everyday assistance.",
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const services = [
  { title: "NDIS Personal Care Services in Wyndham Vale", image: "1576765608535-5f04d1e3f289",
    text: "Our NDIS personal care services help you with everyday routines. Whether you want showering, dressing, grooming, toileting, mobility, etc., our personal care services will be delivered by trained workers and overseen by registered nurses. Just share your NDIS plan details." },
  { title: "NDIS Home Care Services in Wyndham Vale", image: "1584515933487-779824d29309",
    text: "Living comfortably at home requires reliable help. If you have a NDIS plan, you can opt for our NDIS home care services in Wyndham Vale in which our trained workers help you in day-to-day tasks like laundry, meal preparation, cleaning, and many more. Stay comfortably at home with our services." },
  { title: "NDIS House Cleaning Services in Wyndham Vale", image: "1581578731548-c64695cc6952",
    text: "If you want a clean and safe home for yourself but are unable to do it, you can choose our NDIS house cleaning services if they are included in your plan. Our trained workers and staff can help you with cleaning, laundering, basic home tasks, etc according to your schedule and preference. We work around your routine." },
  { title: "Community Nursing Care NDIS in Wyndham Vale", image: "1576091160399-112ba8d25d1d",
    text: "Our community nursing care in Wyndham Vale is led by registered nurses who provide disability and clinical care to people. Our community nursing care services include assessing needs, planning care, and guiding you through every step." },
  { title: "NDIS Capacity Building in Wyndham Vale", image: "1573497620053-ea5300f94f21",
    text: "Under NDIS capacity building, we cover skill development, therapy support & training and much more, which helps you to become independent and confident about yourself. It will be led by our nurse-led workers" },
  { title: "Social and Community NDIS Support Coordination in Wyndham Vale", image: "1521791136064-7986c2920216",
    text: "The NDIS plan can be complicated for you. We will make it easy for you with our NDIS support coordination services. We help you to decode your plan, connect you with the right worker and set up your support and prepare for your plan review." },
  { title: "Social and Community Activity in Wyndham Vale", image: "1529156069898-49953e39b3ac",
    text: "If you want to attend social activities or community events and are unable to do it alone, you can go with your NDIS plan. We provide social community services where we help you to attend local events and support you along the way. Likewise, you are able to try new things and stay connected with your community." },
];

const reasons = [
  ["NDIS compliance", "We are a registered NDIS service provider in Melbourne and make sure to follow all NDIS compliance."],
  ["Nurse-led care", "We have a team of registered nurses who hold a deep understanding of disability care and bring years of experience to their care."],
  ["24 x 7 support", "We understand that support needs do not stop. That is why we provide 24/7 services. You can contact us on weekends, weekdays and after hours."],
  ["Clear Communication", "Your support plan is built around your NDIS goals. We do not provide the same model for everyone. We review your NDIS plan and plan your support accordingly."],
  ["Culturally Sensitive Team", "We have a culturally sensitive team that supports all backgrounds, languages, and preferences, and makes sure to keep communication clear."],
];

const localHelp = [
  ["Wyndham City Council", "Community Connector Program, a good starting point for local support (03 8734 4514)."],
  ["Local Area Coordination (LAC)", "Delivered across Wyndham by the Brotherhood of St Laurence (1300 275 634)."],
  ["NDIS", "The National Disability Insurance Agency, at ndis.gov.au and 1800 800 110."],
  ["NDIS Quality and Safeguards Commission", "Check provider registration and make a complaint at ndiscommission.gov.au."],
];

const areas = ["Werribee", "Hoppers Crossing", "Tarneit", "Truganina", "Point Cook", "Williams Landing", "Laverton", "Manor Lakes", "more"];

const steps = [
  ["Contact us", "Simply reach out to us on WhatsApp or call 0373037203. Our executive will ask about your NDIS plan, your goals, and your funding, etc."],
  ["Pick your support", "We will help you choose your services according to your goals and your plan, and begin the services."],
  ["Connect with your team", "We will connect you with a dedicated support team according to your goals. We keep making adjustments and support you as needed."],
];

const faqs = [
  ["How can I find the best NDIS service provider in Wyndham Vale?", "If you're looking for the best NDIS service provider in Wyndham Vale, you should check their NDIS Commission and registration, compare the local options, and check their experience and reviews. EverCare Community Support is one of the NDIS service providers who are trusted by many Wyndham Vale families."],
  ["Is all your NDIS service fully funded by NDIS?", "Most of our services are covered under the NDIS plan. As a leading NDIS provider in Wyndham Vale, we will check your NDIS plan and help you to understand which support is covered as well as how to use most of your funding."],
  ["Do you provide disability support services on weekends too?", "Yes. As a leading NDIS service provider in Wyndham Vale, we serve 24 x 7. You can contact us even on weekends for any kind of disability support services. We will arrange it for you."],
  ["I got my NDIS plan from some other company. Can you help me with NDIS support coordination?", "Yes, we are specialised in it. We will help you to understand your plan, help you to find help and connect you with the correct team as well as guide you on how to use most of the funding."],
  ["Can I switch to your service from another NDIS service provider in Wyndham Vale?", "Yes, we welcome all the NDIS participants in Wyndham Vale and across Melbourne. Whether you are new to NDIS or just want to switch from another provider, you can reach out to us."],
];

const center = { textAlign: "center" as const };

export default function WyndhamValePage() {
  return (
    <div className="melton-south-page">
      <section className="ms-hero">
        <div className="ms-wrap ms-split">
          <div>
            <h1>NDIS Support Providers in Wyndham Vale</h1>
            <p>If you are looking for the best disability support service in Wyndham Vale, Evercare Community Support can help you to get nurse-led services. Families in Wyndham, reach out to us for personal care, home care, community nurses and much more. Get 24/7 nurse-led support, delivered at home and in the community.</p>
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
          <h2>Registered NDIS Provider in Wyndham Vale</h2>
          <h3>NDIS Support for Wyndham Vale Families</h3>
          <p>Evercare Community Support is a registered, nurse-led NDIS service provider across Melbourne. We do not provide one-size-fits-all services. Our support services are personalised and built around your NDIS plan and your requirements. We have a team of registered nurses who hold extensive disability care experience. For the last three years, we have been helping Wyndham Vale families to get support under the NDIS plan.</p>
          <p>As a leading NDIS service provider in Wyndham Vale, we meet NDIS specifications and comply with the NDIS Code of Conduct, NDIS worker screening requirements and NDIS quality indicators. We can help you with daily living, personal care, household tasks, skill development, therapy activities, etc according to your NDIS plan and funding.</p>
          <p>Whether you are new to NDIS or want to switch to new NDIS service providers, we are here for you. Contact us anytime, even on weekends.</p>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>NDIS Disability Support Services in Wyndham Vale, We Provide</h2>
          <p style={center} >At Evercare Community Support, we provide a wide range of NDIS support. However, your NDIS plan and your goals decide what type of support we can deliver to you. Here are the services we can help you with-</p>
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
          <h2 style={center}>Why Choose EverCare as Your Best NDIS Provider in Wyndham Vale?</h2>
          <p style={center}>There are so many NDIS registered providers in Wyndham Vale; here is the reason why we stand out among the Wyndham Vale families.</p>
          <div className="ms-reasons">
            {reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>Local Help for NDIS Participants in Wyndham Vale</h2>
          <p style={center}>If you have an NDIS plan, we make all the local services accessible for you around Wyndham Vale. Here is the local help we provide to NDIS Participants in Wyndham Vale</p>
          <div className="ms-reasons">
            {localHelp.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="ms-section ms-dark">
        <div className="ms-wrap">
          <h2>Suburbs We Serve Around Wyndham Vale</h2>
          <p className="ms-lead">EverCare Community Support is situated in Melbourne, but we provide services across Melbourne and Victoria. We hold a strong presence in Wyndham Vale and nearby suburbs. Our coverage-</p>
          <ul className="ms-areas">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap">
          <h2 style={center}>How to Start with Our Care NDIS Support in Wyndham Vale?</h2>
          <p style={center}>EverCare Community Support is a trusted disability support service in Wyndham Vale. Here is how you can start with us</p>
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
import type { Metadata } from "next";
import Link from "next/link";
import "../ndis-providers-melton-south/melton-south.css";

export const metadata: Metadata = {
  title: { absolute: "NDIS Providers in Rockbank Mount Cottrell | EverCare" },
  description:
    "Searching for NDIS registered providers in Rockbank or Mount Cottrell? EverCare offers personalised disability support, nursing care and daily living assistance. Contact us today!",
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const services = [
  { title: "NDIS Personal Care Services in Rockbank - Mount Cottrell", image: "1576765608535-5f04d1e3f289",
    text: "We provide various personal care services which help you to manage your daily activities and make your life more comfortable, dignified, and independent. Under our personal care service, you will get a trained support worker who will be supervised by a registered nurse for every kind of daily routine." },
  { title: "NDIS Home Care and House Cleaning Services in Rockbank - Mount Cottrell", image: "1581578731548-c64695cc6952",
    text: "If you're looking for an everyday home task like tidying, laundry, cleaning, meal preparation, and other basic home routines, we will help you to get NDIS house cleaning services across Melbourne. We provide home care and house services according to your plan and support needs." },
  { title: "Community Nursing Care NDIS in Rockbank - Mount Cottrell", image: "1576091160399-112ba8d25d1d",
    text: "When clinical care is needed at home, we provide community nursing care in Rockbank - Mount Cottrell. We have a team of experience and registered nurses who make sure to provide a disability support with professional clinical care, assessing needs, planning, care, and guide you through every stage." },
  { title: "NDIS Capacity Building Service in Rockbank - Mount Cottrell", image: "1573497620053-ea5300f94f21",
    text: "When an NDIS participant needs capacity building services, we will help you to get appropriate services like skill development, therapy support, physio training, practical confidence, and many more. Our capacity building services are built on one skill at a time. Which capacity-building service you will get totally depends on your NDIS plan as well as your needs." },
  { title: "NDIS Support Coordination in Rockbank - Mount Cottrell", image: "1521791136064-7986c2920216",
    text: "Our NDIS support coordination services help you to understand your NDIS plan and help you to arrange the funding accordingly. NDIS plan should support you, not make you confused. That is why our support coordinator helps you to explore service options and walk through changes in your circumstances." },
];

const choose = [
  "Whether they provide the specific support you need",
  "Whether they service your address and preferred schedule",
  "Their experience supporting people with similar needs",
  "Their pricing, cancellation terms and service agreement",
  "How they handle feedback, safety and changes to your supports",
];

const reasons = [
  ["Nurse-led care", "We have a team of registered nurses with extensive disability care experience."],
  ["24/7 availability", "We provide support when you need it, including weekends and after hours"],
  ["Goal-focused plans", "We built services around your NDIS goals. No one-size-fits-all for NDIS participants."],
  ["Transparent communication", "We keep everything transparent, from clear reporting and easy contact to straightforward plans."],
  ["Fully NDIS registered", "As a registered NDIS provider, we are compliant with all NDIS quality and safeguarding standards."],
];

const areas = ["Rockbank", "Mount Cottrell", "Melton", "Melton West", "Kurunjang", "Brookfield", "Harkness", "Aintree", "Deanside", "Fraser Rise", "Caroline Springs"];

const steps = [
  ["Contact us", "Call or WhatsApp on 03 7303 7203. Let's discuss your NDIS Plan, Goals, Funding, and types of support available to you."],
  ["Select the services", "We'll assist in identifying which services best align with your plan and needs, as well as determine how much of each service is required."],
  ["Begin your support", "A specialised support team works toward achieving your goals. We will regularly communicate with you to assess progress and make adjustments if needed."],
];

const faqs = [
  ["What NDIS services are available in Rockbank and Mount Cottrell?", "Your personal care, home assistance, support coordination, community access, capacity-building supports and community nursing are examples of the supports that you can obtain through the NDIS based upon what you need and what is written in your NDIS plan."],
  ["Do I need to use an NDIS-registered provider?", "It depends on who manages your NDIS funds and the type of support you need. If the NDIA manages your funds, you will usually need to use registered providers. If you are Plan Managed or Self Managed, you have more flexibility to choose providers who meet NDIS criteria and are approved in your plan. For more information, speak to your Plan Manager or the NDIA."],
  ["Can I get NDIS personal care at home?", "Yes, if personal care is included as a line item in your plan. Support varies from person to person, so talk to your provider about your routine, preferences, and how much assistance you need."],
  ["Can NDIS funding cover house cleaning in Rockbank - Mount Cottrell?", "Yes, if household cleaning is related to your disability support needs and fits NDIS guidelines. Funding depends on your NDIS plan. Before booking, check with your plan manager, support coordinator, or the NDIA."],
  ["What does an NDIS support coordinator do?", "Your coordinator can assist in understanding your plan, finding service providers and arranging for services. Your level of assistance from a coordinator will depend on your specific plan and the situation."],
];

const center = { textAlign: "center" as const };

export default function RockbankMountCottrellPage() {
  return (
    <div className="melton-south-page">
      <section className="ms-hero">
        <div className="ms-wrap ms-split">
          <div>
            <h1>NDIS Providers in Rockbank Mount Cottrell | EverCare</h1>
            <p>Get personalised disability service support in Rockbank - Mount Cottrell with Evercare Community Support. We make everyday life easier and help NDIS participant work towards their personal goal. Whether you need personal care, home care, community nursing support, coordination, or more, we provide full NDIS-compliant services in Rockbank - Mount Cottrell.</p>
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
          <h2>NDIS Registered Provider in Rockbank - Mount Cottrell to Make an Independent Person</h2>
          <p>NDIS participant in Rockbank - Mount Cottrell is able to access a wide range of disability support services. If you have one of them, choose Evercare. We are a nurse-led and registered service provider in Rockbank - Mount Cottrell. Our support workers are led by experienced nurses to deliver support at home or in the community, depending upon the needs and the NDIS plan.</p>
          <p>Our team bring clinical expertise and genuine care to every visit. For the last three years, we have been working with NDIS participants across Rockbank, Mount Cottrell and across Melbourne and helping you live life on your terms under the NDIS plan. However, the availability and suitability of each support will depend upon your individual circumstances, your plan and the supported funding.</p>
          <p>Whether you want NDIS personal care, home care, capacity building or support coordination, we provide everything. Being a registered NDIS provider, we make sure to meet all the NDIS specifications, follow the NDIS Code of Conduct, NDIS worker screening requirements, the Privacy Act, as well as Work Health and Safety legislation for your protection.</p>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>Comprehensive NDIS Services We Provide in Rockbank - Mount Cottrell</h2>
          <p style={center}>Evercare Community Support provides comprehensive NDIS disability support in Rockbank - Mount Cottrell. We understand the needs of every NDIS plan and provide the support accordingly.</p>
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
          <h2 style={center}>How to Choose an NDIS Provider in Rockbank - Mount Cottrell</h2>
          <p style={center} >One of the best NDIS providers in Rockbank - Mount Cottrell or across Melbourne is the one who understands your goals, communicates clearly and delivers the support you need. When you compare different types of NDIS providers in your area, make sure to consider.</p>
          <div className="ms-panel">
            <ul>{choose.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <p style={{ marginTop: "24px" }}>You may verify a provider&apos;s registration status by using the official NDIS channels and contacting the provider to inquire about their registration, the geographical areas in which they offer services, and their current capacity.</p>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>What Makes Evercare One of the Best NDIS Providers in Rockbank – Mount Cottrell</h2>
          <p style={center}>Families searching for the best NDIS providers in Rockbank - Mount Cottrell want reliability, not promises. Here is why we stand out:</p>
          <div className="ms-reasons">
            {reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="ms-section ms-dark">
        <div className="ms-wrap">
          <h2>Areas We Serve Around Rockbank – Mount Cottrell</h2>
          <p className="ms-lead">Evercare Community Support is based in Melbourne, Victoria. However, we proudly provides Rockbank – Mount Cottrell ares.</p>
          <ul className="ms-areas">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="ms-lead">and nearby communities across the City of Melton.</p>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap">
          <h2 style={center}>How to Access NDIS Support in Rockbank – Mount Cottrell With Us</h2>
          <p style={center}>Starting with Evercare is straightforward. We make it easy for all NDIS participants.</p>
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
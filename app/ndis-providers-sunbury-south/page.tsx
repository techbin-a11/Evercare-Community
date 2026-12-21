import type { Metadata } from "next";
import Link from "next/link";
import "../ndis-providers-melton-south/melton-south.css";

export const metadata: Metadata = {
  title: { absolute: "NDIS Providers in Sunbury South | EverCare" },
  description:
    "Searching for NDIS registered providers in Sunbury South? EverCare offers personalised disability support, nurse-led care, daily living assistance and community participation. Contact us today!",
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const services = [
  { title: "NDIS Personal Care Services in Sunbury South", image: "1576765608535-5f04d1e3f289",
    text: "Our personal care core support includes assistance with daily activities and personal care to maintain a healthy routine. Our support worker will help you with showering, dressing, grooming, toileting, mobility and much more. Our support is completely planned around your preferences, needs and your goals. We discuss what type of support you need and how it may fit with your NDIS plan during the consultation." },
  { title: "NDIS Home Care and Home Cleaning Services in Sunbury South", image: "1581578731548-c64695cc6952",
    text: "Manage household tasks with your NDIS plan. Our home care support includes assistance with household tasks like cleaning, laundry, tidying, as well as meal preparation, basic routines and much more. Service availability and the support we provide in Sunbury South totally depend upon your needs, your plans and the agreed service management. However, you will get a trained worker who has years of experience with us." },
  { title: "Social and Community Activity Support in Sunbury South", image: "1529156069898-49953e39b3ac",
    text: "If you want to take part in social, recreation or community activities, you can opt for community access support with us. We provide community support to help NDIS participants engage with activities and enjoy events. It will be led by our registered nurses who plan disability support with professional clinical care. The entire planned activities revolve around your interest and support fit in your plan." },
  { title: "NDIS Capacity Building in Sunbury South", image: "1573497620053-ea5300f94f21",
    text: "Our capacity building support helps NDIS participants to build their skill and work towards long-term goals. NDIS capacity building program is focussed on skill development, therapy support, physio training, practical confidence, and many more according to your NDIS plan. During the consultation, we will talk about your goal, check what support may be suitable and discuss how progress can be reviewed." },
  { title: "NDIS Support Coordination in Sunbury South", image: "1521791136064-7986c2920216",
    text: "If you are looking for NDIS support coordination, you can contact us to clear up your confusion and ask about current availability and the type of support we can provide. Having an NDIS plan is easy, but how to use it and how it works might be confusing. We will help NDIS participants understand the services in their plan for a smooth lifestyle." },
  { title: "Community Nursing Care NDIS in Sunbury South", image: "1576091160399-112ba8d25d1d",
    text: "At Evercare, we provide nurse-led NDIS services only. We have a team of registered nurses who have disability care experience. Our team of workers will plan disability support with professional clinical care - assess needs, plan care and guide you through every stage according to your health." },
];

const reasons = [
  ["Nurse-led care", "Our team is led by a registered nurse who has years of experience in disability care."],
  ["Personalised support", "We start our NDIS support by discussing your goal, preferences and lifestyle with your NDIS plan."],
  ["24 x 7 support", "By understanding the need for support, we provide 24 x 7 support. You can reach out to us even on weekends, weekdays and after hours."],
  ["Full NDIS compliance", "We are registered NDIS providers and committed to NDIS quality and safeguard requirements."],
  ["Culturally sensitive support", "We have a culturally diverse team who aim to provide respectful support to all the Sunbury South families."],
];

const steps = [
  ["Call", "Simply call or WhatsApp on 0373037203. Our executive will ask about your NDIS plan, discuss the goal and explain what support you can access."],
  ["Pick your support", "We will help you to choose disability support services that align with your goal like home care, skill development, personal care, etc."],
  ["Begin your support", "Once finalised, our dedicated support team starts working for you. If needed, we make adjustments to services."],
];

const areas = ["Sunbury", "Diggers Rest", "Calder Park", "Taylors Lakes", "Sydenham", "Keilor", "Keilor Downs", "Bulla"];

const faqs = [
  ["Does EverCare provide NDIS support in Sunbury South?", "Yes, EverCare Community Support provides support to NDIS participants across Melbourne in Victoria. If you are situated in Sunbury South, contact us; we will arrange support for you."],
  ["Can I get a house cleaning in Sunbury South?", "Yes. We provide house cleaning services in Sunbury South. If support is covered in your NDIS plan, then we will arrange it for you."],
  ["Does EverCare provide flexible support?", "Yes, we provide 24 x 7 availability. You can book your support according to your requirements, including weekends, weekdays, and after-hours support."],
  ["Can I find out which services are covered in my NDIS support?", "If you want to find out which services are included in your NDIS plan, you can contact us. Our team will help you to understand it and confirm funding and eligibility for the appropriate NDIS services."],
];

const center = { textAlign: "center" as const };

export default function SunburySouthPage() {
  return (
    <div className="melton-south-page">
      <section className="ms-hero">
        <div className="ms-wrap ms-split">
          <div>
            <h1>NDIS Providers in Sunbury South | EverCare</h1>
            <p>If you are looking for an NDIS registered provider in Sunbury South, EverCare Community Support can help you to get personalised nurse-led support in Sunbury South as well as across Melbourne. Our support services are available for NDIS participants in Sunbury South. From personal care, home support, and community nursing support to support coordination, all backed by 24/7 availability. Contact us to get any kind of NDIS disability support in Sunbury South.</p>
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
          <h2>NDIS Registered Provider in Sunbury South: Evercare</h2>
          <p>Choosing an NDIS provider in Sunbury South is a personal decision. It is not just about providing you with support. The best NDIS provider is the one who listens to your preferences and works with you.</p>
          <p>At EverCare Community Support, we are an NDIS registered provider in Sunbury South who supports NDIS participants across Victoria. We have an experienced nurse who leads the team and combines disability care experience with a compassionate individual approach. Our registered nurses and support workers bring clinical expertise and genuine care to every visit.</p>
          <p>Being a NDIS registered provider in Sunbury South, we act as a safe care provider, not just a service provider for you. We meet all the NDIS requirements, follow the NDIS Code of Conduct and employ screened workers only. We provide tailored support according to your goals, lifestyle and NDIS plan with a flexible schedule according to your preferences.</p>
          <p>Whether you live in Sunbury South or across Victoria, you can contact us to find out which NDIS services are included in your NDIS plan.</p>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>Comprehensive NDIS Services We Provide in Sunbury South</h2>
          <p style={center}>As a registered NDIS service provider in Sunbury South, we provide all the possible NDIS services that are covered in your NDIS plan.</p>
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
          <h2 style={center}>Why Choose Evercare Community Support As an NDIS Provider in Sunbury South?</h2>
          <p style={center}>Sunbury South families choose Evercare Community Support as the best NDIS provider in Sunbury South. We aim to combine professional experience with respect and a personal approach. Here is the reason why they choose us.</p>
          <div className="ms-reasons">
            {reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>How to Start NDIS Services with Evercare?</h2>
          <p style={center}>At EverCare Community Support, we make disability support services accessible and easy for all. Here is how you can start NDIS support with us.</p>
          <ol className="ms-steps">
            {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="ms-section ms-dark">
        <div className="ms-wrap">
          <h2>Suburbs We Cover Around Sunbury South</h2>
          <p className="ms-lead">EverCare provides NDIS services across Melbourne and Victoria. We hold a strong local presence in Sunbury South and nearby suburbs. Here is our coverage</p>
          <ul className="ms-areas">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="ms-lead">and surrounding areas across the City of Hume and City of Brimbank.</p>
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
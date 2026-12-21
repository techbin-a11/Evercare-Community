import type { Metadata } from "next";
import Link from "next/link";
import "../ndis-providers-melton-south/melton-south.css";

export const metadata: Metadata = {
  title: { absolute: "NDIS Providers in Tarneit | Evercare Community Services" },
  description:
    "Access personalised disability support with Evercare Community Services in Tarneit. Explore NDIS support options, understand available services and find assistance that aligns with your individual needs and goals.",
};

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const services = [
  { title: "NDIS Personal Care Service in Tarneit", image: "1576765608535-5f04d1e3f289", text: [
    "Personal care is crucial in ensuring comfort and dignity, and thus independence. Our NDIS personal care service in Tarneit caters for participants requiring assistance in various aspects of their lives. We primarily help you in the following aspects: bathing and showering, putting on clothes and grooming.",
    "We will help with toileting and continence issues. We will provide assistance with movement and mobility, daily routines and comfort. It is common that sometimes you may think personal assistance may be embarrassing for some participants. We understand that, and for this we try to make sure that your dignity and privacy are respected at all times."] },
  { title: "NDIS Home Care Services in Tarneit", image: "1584515933487-779824d29309", text: [
    "For a lot of people who need support, it is very difficult to keep their room tidy, organised, and safe. At NDIS home care services in Tarneit, we assist our participants to handle their daily chores without sacrificing their independence. Based on the participant's needs and NDIS plan funding, assistance will include general household cleaning.",
    "We will teach the washing of clothes and organising clothes, vacuuming and mopping. We help with knowledge of cleaning the kitchen and bathrooms, and we will help to organise living areas. Our basic aim is to assist you to maintain a tidy home environment based on your preferences and assistance levels."] },
  { title: "NDIS House Cleaning Services in Tarneit", image: "1581578731548-c64695cc6952", text: [
    "A tidy home will make sure that you get comfort and safety in general. However, disability may make it hard for you to keep up with household cleaning. In such a case, our NDIS house cleaning services in Tarneit are here to help you out. We can help you with Dusting, Floor cleaning, bathroom cleaning, and kitchen and laundry cleaning.",
    "The form and amount of help required will be determined based on your individual situation and your NDIS plan. Our aim is simple, we want to make your everyday home management simpler without you having to compromise your independence and control over your living space."] },
  { title: "Community Nursing Support NDIS Tarneit", image: "1576091160399-112ba8d25d1d", text: [
    "There are some participants who have a need for additional specialised healthcare services along with their usual disability support service. Our community support service adopts a nursing approach that includes nursing expertise for provision and coordination of appropriate services.",
    "Nursing services based on your requirements may include health assessments and ongoing assessments. We will provide support in meeting their clinical care needs. We provide medication support where appropriate. Our goal is to provide safe, consistent and person-centred care. We make sure that the clinical services are provided by appropriately qualified professionals as per the requirements."] },
  { title: "NDIS Capacity Building Services in Tarneit", image: "1573497620053-ea5300f94f21", text: [
    "We understand that independence is not only about getting help but it is also learning skills and gaining confidence to perform more aspects of everyday life. Our focus is on the development of daily living skills, development of social and communication skills and more independent participation in the community.",
    "Where therapeutic or specialised training is needed, we will assist participants in connecting to appropriate professionals and related services."] },
  { title: "NDIS Support Coordination in Tarneit", image: "1521791136064-7986c2920216", text: [
    "In most cases, we have seen that people find it very difficult to understand NDIS plans and service providers. We can help you to understand your NDIS plan and supported services. We help you identify appropriate service providers, and we will work together towards achieving your NDIS goals."] },
  { title: "Social and Community Participation Support", image: "1529156069898-49953e39b3ac", text: [
    "Our team believes that community involvement is one way to increase confidence, establish connections, and give yourself a chance to discover new things. EverCare Community support can include attendance at community events. We will motivate you to take part in recreational activities and arrange social group and community visits. EverCare will help you establish friendships and social connections."] },
];

const reasons = [
  ["Support Led by Nurses", "We practice the nurse-led model of support where we provide an effective blend of healthcare expertise and care for disabilities."],
  ["NDIS Compliance", "We make every effort to meet all NDIS registration, quality, safeguarding, and worker screening requirements."],
  ["Individualised Approach", "Your needs, preferences and routine will determine the type of support you get from us. We don’t practice the one-size-fits-all method."],
  ["Diverse Staff", "We respect your culture, background and preferences. We practice an approach that aims to provide a comfortable and respectful experience to participants."],
  ["Transparency", "We emphasise transparency and communication. Participants and their families should be aware of the services provided and have the ability to give feedback."],
  ["24/7 Support Availability", "We provide support availability 24/7 based on the agreed service arrangement and support requirements."],
];

const areas = ["Wyndham Vale", "Hoppers Crossing", "Truganina", "Werribee", "Point Cook", "Melton", "Melton South", "Rockbank", "Williams Landing"];

const steps = [
  ["Contact Us", "Contact us via phone call, email or our website. Dial 03 7303 7203 and discuss your needs with our staff. We will hear you out and understand your situation and your needs."],
  ["Discuss Your NDIS Plan", "We will talk about your NDIS plan, available funding, support needs and objectives."],
  ["Personalised Support", "Once we understand your requirements, we match you with a suitable team member and begin support tailored to your needs and routines. Your program starts as agreed, with regular check-ins to adjust as your goals change."],
];

const faqs = [
  ["What are the tips for finding the best NDIS providers in Tarneit?", "The first thing to do is see if the provider is registered with the NDIS, their services, worker screening process and experience. The other things you should keep in mind are communication, flexibility and understanding your goals."],
  ["Do EverCare Community Support provide personal care services in Tarneit?", "Yes, we provide you with personal care help in your daily routine such as showering, dressing, personal grooming, hygiene and mobility."],
  ["Can I access NDIS house cleaning services in Tarneit?", "Yes. Eligible participants can receive help with their household cleaning if it is necessary for them in connection with their disability and provided for in the participant's NDIS plan. Our professionals will help you to choose from all the available options."],
  ["Do you support participants on weekends and after working hours?", "Yes. Flexible support options include weekends and after hours as well. You can discuss availability and schedule of support during the first consultation."],
  ["Can EverCare Community Support help participants with plan-managed and self-managed NDIS plans?", "We can discuss service options for participants having various funding management arrangements in their NDIS plans. It depends on the type of your NDIS plan and its service requirements."],
];

const center = { textAlign: "center" as const };

export default function TarneitPage() {
  return (
    <div className="melton-south-page">
      <section className="ms-hero">
        <div className="ms-wrap ms-split">
          <div>
            <h1>NDIS Providers in Tarneit for Personalised Disability Support</h1>
            <p>Are you looking for the right disability support provider? If yes, we are here. EverCare, with its core time is providing personalised disability support services for NDIS participants in Tarneit. We provide disability care, help and assistance to our clients based on their unique requirements and needs.</p>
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
          <h2>Trust EverCare: NDIS Registered Provider in Tarneit</h2>
          <p>The right NDIS provider goes beyond choosing the disability support services. The Best NDIS provider in Tarneit means you are choosing people who listen and understand your requirements and are truly concerned about your wellbeing.</p>
          <p>EverCare Community Support is a nurse-led disability support organisation that works with NDIS participants all across Melbourne and Victoria. Our services include a combination of healthcare experience and person-centred care assistance. Our mission is to provide disability support services that ensure your dignity, confidentiality and independence.</p>
        </div>
      </section>

      <section className="ms-section ms-tint">
        <div className="ms-wrap">
          <h2 style={center}>All Disability Support Services in Tarneit</h2>
          <p style={center} >At EverCare Community Support, we offer various kinds of NDIS assistance that assist participants both in their homes and communities. Whether or not you get assistance and how much of it is based on your NDIS plan, funding and your eligibility criteria.</p>
          {services.map((s) => (
            <article className="ms-service" key={s.title}>
              <img src={img(s.image)} alt={s.title} loading="lazy" />
              <div><h3>{s.title}</h3>{s.text.map((t) => <p key={t}>{t}</p>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap">
          <h2 style={center}>Why Choose EverCare Community Support as the Best NDIS Provider in Tarneit?</h2>
          <p style={center}>At EverCare Community Support, we are assured that effective disability support starts by listening. This is what participants and their families can expect from our approach.</p>
          <div className="ms-reasons">
            {reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="ms-section ms-dark">
        <div className="ms-wrap">
          <h2>Areas We Serve Around Tarneit</h2>
          <p className="ms-lead">EverCare Community Support is located in Melbourne, Victoria, Australia, and delivers disability services across Melbourne and Victoria.</p>
          <ul className="ms-areas">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-wrap">
          <h2 style={center}>How to Begin Getting NDIS Support Services in Tarneit?</h2>
          <p style={center}>Initiation of support services is not supposed to be complicated. EverCare Community Support aims to make this process clear, easy and comfortable for you and your family.</p>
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
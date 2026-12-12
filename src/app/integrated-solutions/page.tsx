import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, BookOpen, Check, Code2, DraftingCompass, FileText, Phone } from "lucide-react";
import { HubPageLayout } from "@/components/hub/HubPageLayout";
import styles from "./solutions.module.css";

const TITLE = "Integrated Solutions by MV | Assignment & Project Support";
const DESCRIPTION = "Tutoring, coding and project guidance, AutoCAD drafting support, and reports and presentations. Clear pricing, original work, and human review.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/integrated-solutions" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/integrated-solutions" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const services = [
  { icon: BookOpen, title: "Assignment support", description: "Understand the brief. Strengthen your work.", detail: "Tutoring, explanations, and feedback on your draft to help you move forward with confidence." },
  { icon: Code2, title: "Coding & projects", description: "Work through the problem, together.", detail: "Programming help, debugging, and technical guidance for your code and projects." },
  { icon: DraftingCompass, title: "AutoCAD & drafting", description: "Bring clarity to every drawing.", detail: "Drawing guidance and design review to help you refine your plans and technical drafts." },
  { icon: FileText, title: "Reports & presentations", description: "Give your ideas a clear structure.", detail: "Support with formatting, slides, and spreadsheets so your work is easier to follow." },
];

const steps = [
  { title: "Share what you need", text: "Call with your brief, current work, and deadline. We’ll discuss where you need support." },
  { title: "Agree the details", text: "We agree the scope, price, deadline, and advance before work starts. Extra work needs your approval." },
  { title: "Review & refine", text: "Review the first draft and share feedback within 24 hours. Up to two minor revisions are included." },
];

export default function IntegratedSolutionsPage() {
  return (
    <HubPageLayout>
      <div className={styles.page}>
        <section className={styles.hero} aria-labelledby="solutions-title">
          <div className={styles.orbits} aria-hidden="true"><span /><span /><span /></div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> Integrated Solutions by MV</p>
            <h1 id="solutions-title">A little guidance.<br /><em>A clearer way forward.</em></h1>
            <p className={styles.lead}>Assignment & project support</p>
            <p className={styles.intro}>Tutoring, technical guidance, and thoughtful feedback on your work. From the first question to the final review, let’s make progress together.</p>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href="tel:+916283849316">Book support <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className={styles.textLink} href="#support-services">Explore services <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className={styles.heroNote}><span>Clarity at every step</span><p>Clear pricing.<br />Original work.<br />Human review.</p><div className={styles.noteLine} /></div>
        </section>

        <section className={styles.services} id="support-services" aria-labelledby="services-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>01 / How we can help</p><h2 id="services-title">Support for your next step.</h2></div><p>Bring your questions, your drafts,<br />and the ideas you’re working on.</p></div>
          <div className={styles.serviceGrid}>
            {services.map(({ icon: Icon, title, description, detail }, index) => (
              <article className={styles.serviceCard} key={title}>
                <div className={styles.cardTop}><Icon size={25} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div>
                <h3>{title}</h3><p className={styles.cardDescription}>{description}</p><p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.referral} aria-labelledby="referral-title">
          <div className={styles.discount}><span>20<small>%</small></span><p>OFF FOR A NEW CLIENT</p></div>
          <div><p className={styles.eyebrow}>Good support is worth sharing</p><h2 id="referral-title">Refer someone.<br />Give them a head start.</h2><p>The new client gets 20% off, or the person who refers them gets an incentive.</p><div className={styles.referralHow}><span>How to refer</span><p>Share our contact details and ask the new client to mention your name when they get in touch.</p></div></div>
        </section>

        <section className={styles.process} aria-labelledby="process-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>02 / Simple & transparent</p><h2 id="process-title">Know what to expect.</h2></div><p>Scope, price, and deadline.<br />Agreed together, upfront.</p></div>
          <ol className={styles.steps}>{steps.map((step, index) => <li key={step.title}><span className={styles.stepNumber}>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
          <div className={styles.policies}>
            <div><Check size={18} aria-hidden="true" /><h3>Reviewed by a human</h3><p>AI may assist. Every final deliverable is manually reviewed.</p></div>
            <div><Check size={18} aria-hidden="true" /><h3>Clear payment terms</h3><p>An agreed advance is due before work starts. The balance is due within two hours of final delivery.</p></div>
            <div><Check size={18} aria-hidden="true" /><h3>Originality & delivery</h3><p>A 50% refund applies in qualifying cases under our originality and delivery terms. Ask us about the terms when agreeing your scope.</p></div>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <p className={styles.eyebrow}>Let’s work through it</p><h2 id="contact-title">Your next step starts<br />with a conversation.</h2><p>Book support or make a referral.</p><a href="tel:+916283849316" className={styles.phone}><Phone size={24} strokeWidth={1.4} aria-hidden="true" />62838 49316<ArrowUpRight size={24} aria-hidden="true" /></a><span className={styles.contactNote}>Mention your referrer’s name when you call.</span>
        </section>
      </div>
    </HubPageLayout>
  );
}


import React from "react";
import {
  FileText,
  ShieldCheck,
  Globe,
  Users,
  Landmark,
  Smartphone,
  LockKeyhole,
  ExternalLink,
  Scale,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  CheckCircle,
  Info,
  Clock,
  BookOpen,
} from "lucide-react";

const sections = [
  { id: "introduction", title: "Introduction", icon: BookOpen },
  { id: "acceptance", title: "Acceptance of Terms", icon: CheckCircle },
  { id: "about-chuna", title: "About Chuna SACCO", icon: Landmark },
  { id: "website-use", title: "Use of This Website", icon: Globe },
  { id: "website-information", title: "Website Information", icon: Info },
  { id: "membership", title: "Membership Applications", icon: Users },
  { id: "financial-services", title: "Financial Products and Services", icon: Landmark },
  { id: "online-services", title: "Online Services and Third-Party Platforms", icon: Smartphone },
  { id: "user-responsibilities", title: "Your Responsibilities", icon: ShieldCheck },
  { id: "intellectual-property", title: "Intellectual Property", icon: FileText },
  { id: "privacy", title: "Privacy and Data Protection", icon: LockKeyhole },
  { id: "external-links", title: "External Links", icon: ExternalLink },
  { id: "availability", title: "Website Availability", icon: Clock },
  { id: "liability", title: "Limitation of Liability", icon: Scale },
  { id: "changes", title: "Changes to These Terms", icon: FileText },
  { id: "governing-law", title: "Governing Law", icon: Scale },
  { id: "contact", title: "Contact Information", icon: Mail },
];

const Section = ({ id, title, number, children }) => (
  <section
    id={id}
    style={{
      scrollMarginTop: 110,
      marginBottom: 42,
      paddingBottom: 30,
      borderBottom: "1px solid #e5eee8",
    }}
  >
    <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
      <div
        style={{
          minWidth: 38,
          height: 38,
          borderRadius: 12,
          background: "#e9f7ee",
          color: "#16834b",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 14,
        }}
      >
        {number}
      </div>
      <div style={{ flex: 1 }}>
        <h2
          style={{
            fontSize: 21,
            fontWeight: 750,
            color: "#123d29",
            margin: "5px 0 17px",
          }}
        >
          {title}
        </h2>
        <div style={{ color: "#52645a", fontSize: 14.5, lineHeight: 1.85 }}>
          {children}
        </div>
      </div>
    </div>
  </section>
);

const InfoCard = ({ icon: Icon, title, children }) => (
  <div
    style={{
      display: "flex",
      gap: 13,
      padding: 18,
      background: "#f6faf7",
      border: "1px solid #e4eee7",
      borderRadius: 14,
      marginBottom: 12,
    }}
  >
    <div
      style={{
        width: 38,
        height: 38,
        flexShrink: 0,
        borderRadius: 11,
        background: "#e2f3e8",
        color: "#16834b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon size={19} />
    </div>
    <div>
      <h3 style={{ color: "#17452e", fontSize: 14, fontWeight: 700, margin: "0 0 5px" }}>
        {title}
      </h3>
      <div style={{ fontSize: 13.5, color: "#617066", lineHeight: 1.75 }}>
        {children}
      </div>
    </div>
  </div>
);

const TermsOfService = () => {
  const lastUpdated = "23 December 2026";

  return (
    <div style={{ background: "#f7faf8", minHeight: "100vh" }}>
      {/* HERO */}
      <div
        style={{
          background: "linear-gradient(125deg, #073b27 0%, #087443 55%, #15945b 100%)",
          padding: "75px 20px 85px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.12)",
            right: "-100px",
            top: "-150px",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 240,
            height: 240,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.10)",
            right: "80px",
            bottom: "-180px",
          }}
        />

        <div style={{ maxWidth: 1120, margin: "0 auto", position: "relative" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 30,
              padding: "8px 15px",
              color: "#d8f8e5",
              fontSize: 12,
              fontWeight: 650,
              marginBottom: 22,
            }}
          >
            <FileText size={15} />
            WEBSITE TERMS OF USE
          </div>

          <h1
            style={{
              color: "#ffffff",
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.15,
              margin: "0 0 18px",
              maxWidth: 720,
            }}
          >
            Terms of Service
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.82)",
              fontSize: 16,
              lineHeight: 1.8,
              maxWidth: 700,
              margin: "0 0 25px",
            }}
          >
            Please read these terms carefully before using the Chuna DT SACCO
            website. They explain the conditions that apply when accessing and
            using our online information and services.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 20,
              color: "#d7f5e2",
              fontSize: 12.5,
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <ShieldCheck size={15} /> Chuna DT SACCO Ltd
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Clock size={15} /> Last updated: {lastUpdated}
            </span>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          maxWidth: 1120,
          margin: "-35px auto 0",
          padding: "0 20px 75px",
          position: "relative",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            borderRadius: 18,
            padding: "25px 28px",
            boxShadow: "0 8px 35px rgba(15,60,35,0.07)",
            border: "1px solid #e7efe9",
            marginBottom: 30,
          }}
        >
          <div style={{ display: "flex", gap: 15, alignItems: "flex-start" }}>
            <div
              style={{
                background: "#e7f5eb",
                color: "#16834b",
                borderRadius: 12,
                padding: 12,
              }}
            >
              <Info size={23} />
            </div>
            <div>
              <h3 style={{ margin: "0 0 7px", color: "#17452e", fontSize: 16 }}>
                About these terms
              </h3>
              <p style={{ margin: 0, color: "#627168", fontSize: 13.5, lineHeight: 1.8 }}>
                These Terms of Service govern access to and use of the public
                Chuna DT SACCO website. Specific SACCO products, membership
                arrangements and digital services may be subject to separate
                agreements and terms.
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(230px, 270px) 1fr", gap: 35, alignItems: "start" }}>
          {/* TABLE OF CONTENTS */}
          <aside
            style={{
              background: "#ffffff",
              border: "1px solid #e7efe9",
              borderRadius: 16,
              padding: 22,
              position: "sticky",
              top: 95,
            }}
          >
            <h3
              style={{
                fontSize: 13,
                color: "#17452e",
                fontWeight: 800,
                margin: "0 0 17px",
                letterSpacing: 0.5,
              }}
            >
              CONTENTS
            </h3>

            <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "8px 7px",
                    borderRadius: 8,
                    color: "#607168",
                    fontSize: 12.5,
                    textDecoration: "none",
                    lineHeight: 1.5,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#eef7f0";
                    e.currentTarget.style.color = "#087443";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#607168";
                  }}
                >
                  <span style={{ color: "#169456", fontWeight: 700, minWidth: 18 }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                  <ChevronRight size={13} style={{ marginLeft: "auto", flexShrink: 0 }} />
                </a>
              ))}
            </nav>
          </aside>

          {/* TERMS */}
          <main
            style={{
              background: "#ffffff",
              border: "1px solid #e7efe9",
              borderRadius: 16,
              padding: "35px clamp(18px, 4vw, 42px)",
              minWidth: 0,
            }}
          >
            <p style={{ color: "#617066", fontSize: 14, lineHeight: 1.9, marginTop: 0 }}>
              Welcome to the Chuna DT SACCO website. These Terms of Service set
              out the conditions under which visitors may access and use this
              website. By accessing or using the website, you agree to comply
              with these terms.
            </p>

            <Section id="introduction" number="01" title="Introduction">
              <p>
                Chuna DT SACCO Ltd (referred to in these terms as "Chuna SACCO",
                "the SACCO", "we", "our" or "us") provides this website to share
                information about the organisation, its activities, products,
                services and other relevant updates.
              </p>
              <p>
                These terms apply to visitors and users who access the public
                website. They should be read together with our Privacy Policy
                and any additional terms that apply to specific services.
              </p>
            </Section>

            <Section id="acceptance" number="02" title="Acceptance of Terms">
              <p>
                By accessing, browsing or using this website, you acknowledge
                that you have read and understood these terms and agree to be
                bound by them.
              </p>
              <p>
                If you do not agree with these terms, you should discontinue
                use of the website.
              </p>
              <p>
                Where a particular product or service has its own terms,
                conditions or agreement, those additional terms will also
                apply to that product or service.
              </p>
            </Section>

            <Section id="about-chuna" number="03" title="About Chuna SACCO">
              <p>
                Chuna DT SACCO Ltd is a deposit-taking savings and credit
                cooperative society. The website provides information about
                the SACCO, its activities and the services it makes available
                to members and prospective members.
              </p>
              <p>
                Information published on this website is intended to help
                visitors understand the SACCO and its offerings. Visitors
                should contact the SACCO directly where clarification or
                additional information is required.
              </p>
            </Section>

            <Section id="website-use" number="04" title="Use of This Website">
              <p>
                You agree to use this website responsibly and for lawful
                purposes. You must not use the website in a manner that could
                damage, disable, interfere with or compromise its operation,
                security or availability.
              </p>
              <p>In particular, you must not:</p>
              <ul style={{ paddingLeft: 22 }}>
                <li>Use the website for unlawful, fraudulent or misleading activities.</li>
                <li>Attempt to gain unauthorised access to the website, its systems or data.</li>
                <li>Introduce malicious software, harmful code or other disruptive material.</li>
                <li>Interfere with the website's operation or other users' access.</li>
                <li>Copy, distribute or misuse website content without appropriate permission.</li>
                <li>Misrepresent your identity or your relationship with Chuna SACCO.</li>
              </ul>
            </Section>

            <Section id="website-information" number="05" title="Website Information">
              <p>
                We aim to provide information that is clear, relevant and
                reasonably up to date. However, information on this website
                may change as products, services, policies and organisational
                arrangements are reviewed.
              </p>
              <p>
                Website content is provided for general information. It should
                not be treated as a substitute for official product documents,
                written agreements, personalised financial guidance or
                confirmation from authorised SACCO representatives.
              </p>
              <p>
                If you identify information that appears inaccurate or
                outdated, please contact Chuna SACCO for clarification.
              </p>
            </Section>

            <Section id="membership" number="06" title="Membership Applications">
              <p>
                Information on this website about membership is provided for
                general guidance. Submitting an enquiry, application or
                expression of interest through the website does not
                automatically make an applicant a member of Chuna SACCO.
              </p>
              <p>
                Membership is subject to the SACCO's applicable eligibility
                requirements, procedures, governing documents and approval
                processes.
              </p>
              <p>
                Applicants are responsible for ensuring that information
                supplied during an application or enquiry is accurate and
                complete.
              </p>
            </Section>

            <Section id="financial-services" number="07" title="Financial Products and Services">
              <p>
                Information about savings products, loans, interest rates,
                fees, repayment arrangements and other financial services is
                provided for general information and may be subject to change.
              </p>
              <p>
                The publication of a product or service on this website does
                not constitute an offer, guarantee of approval or automatic
                entitlement to that product or service.
              </p>
              <p>
                Eligibility, applicable rates, fees, terms and approval
                decisions are determined in accordance with the SACCO's
                applicable policies, procedures and agreements.
              </p>
              <p>
                Members and prospective members should obtain and review the
                relevant official product documentation before making
                financial decisions.
              </p>
            </Section>

            <Section id="online-services" number="08" title="Online Services and Third-Party Platforms">
              <p>
                The website may contain links or references to online services,
                digital banking platforms, payment channels or other
                technology services provided by Chuna SACCO or third parties.
              </p>
              <p>
                Access to such services may be subject to separate terms,
                security procedures, privacy notices and user requirements.
                These website terms do not replace those separate agreements.
              </p>
              <p>
                Users accessing digital services should follow the relevant
                security instructions and should not disclose passwords,
                personal identification numbers, one-time passwords or other
                confidential access credentials to unauthorised persons.
              </p>
            </Section>

            <Section id="user-responsibilities" number="09" title="Your Responsibilities">
              <p>When using this website, you are responsible for:</p>
              <ul style={{ paddingLeft: 22 }}>
                <li>Providing accurate information when submitting enquiries or forms.</li>
                <li>Maintaining the security of your own devices and internet connection.</li>
                <li>Keeping any confidential account credentials secure.</li>
                <li>Ensuring that your use of the website complies with applicable laws.</li>
                <li>Not attempting to access information or systems without authorisation.</li>
              </ul>
              <p>
                You should notify the SACCO through its official communication
                channels if you become aware of suspected misuse or
                unauthorised activity involving the website.
              </p>
            </Section>

            <Section id="intellectual-property" number="10" title="Intellectual Property">
              <p>
                Unless otherwise indicated, the content and materials
                published on this website, including text, graphics, logos,
                photographs, designs and other materials, are owned by or
                used with permission by Chuna SACCO.
              </p>
              <p>
                You may view and use website content for personal,
                non-commercial and informational purposes. You must not
                reproduce, modify, distribute, publish or commercially exploit
                website materials without the necessary authorisation,
                except where permitted by applicable law.
              </p>
              <p>
                The names, logos and branding of Chuna SACCO must not be used
                in a way that suggests an unauthorised association,
                endorsement or representation.
              </p>
            </Section>

            <Section id="privacy" number="11" title="Privacy and Data Protection">
              <p>
                Chuna SACCO respects the privacy of individuals who interact
                with the organisation through its website and other channels.
                Personal information is handled in accordance with applicable
                data protection laws and the SACCO's Privacy Policy.
              </p>
              <p>
                Our Privacy Policy explains how personal information may be
                collected, used, stored, shared and protected, as well as the
                rights available to individuals under applicable data
                protection laws.
              </p>
              <p>
                Please read the Privacy Policy for more information about
                personal data handling.
              </p>
              <a
                href="/privacy-policy"
                style={{ color: "#087443", fontWeight: 700, textDecoration: "none" }}
              >
                Read our Privacy Policy →
              </a>
            </Section>

            <Section id="external-links" number="12" title="External Links">
              <p>
                This website may contain links to external websites or
                resources operated by other organisations. These links are
                provided for convenience or additional information.
              </p>
              <p>
                Chuna SACCO does not control the content, availability or
                privacy practices of external websites. Accessing an external
                website is at your own discretion, and you should review its
                applicable terms and privacy information.
              </p>
            </Section>

            <Section id="availability" number="13" title="Website Availability">
              <p>
                We aim to keep the website accessible and functioning
                effectively. However, uninterrupted availability cannot be
                guaranteed.
              </p>
              <p>
                Access may occasionally be interrupted, delayed or restricted
                due to maintenance, technical problems, security measures,
                internet connectivity issues or circumstances beyond our
                reasonable control.
              </p>
              <p>
                We may update, suspend or discontinue parts of the website
                where necessary, subject to applicable legal requirements.
              </p>
            </Section>

            <Section id="liability" number="14" title="Limitation of Liability">
              <p>
                To the extent permitted by applicable law, Chuna SACCO shall
                not be responsible for losses arising solely from a user's
                improper use of the website, reliance on outdated general
                information without seeking confirmation, or inability to
                access the website due to circumstances beyond the SACCO's
                reasonable control.
              </p>
              <p>
                Nothing in these terms is intended to exclude or limit any
                liability or legal responsibility that cannot lawfully be
                excluded or limited under applicable Kenyan law.
              </p>
              <p>
                These terms do not affect rights or remedies available to
                users under applicable consumer protection, data protection
                or other relevant laws.
              </p>
            </Section>

            <Section id="changes" number="15" title="Changes to These Terms">
              <p>
                Chuna SACCO may revise these Terms of Service from time to
                time to reflect changes in its website, services, legal
                requirements or organisational practices.
              </p>
              <p>
                Updated terms will be published on this page. Visitors are
                encouraged to review this page periodically to remain informed
                about the applicable terms.
              </p>
              <p>
                The date shown at the beginning of the page indicates when
                these terms were last updated.
              </p>
            </Section>

            <Section id="governing-law" number="16" title="Governing Law">
              <p>
                These terms shall be interpreted in accordance with the laws
                of the Republic of Kenya.
              </p>
              <p>
                Any dispute relating to the use of this website shall be
                handled in accordance with applicable Kenyan law and the
                relevant legal processes.
              </p>
            </Section>

            <Section id="contact" number="17" title="Contact Information">
              <p>
                If you have questions, concerns or requests relating to these
                Terms of Service, please contact Chuna SACCO through its
                official communication channels.
              </p>

              <div
                style={{
                  background: "linear-gradient(135deg, #edf8f0, #f7fbf8)",
                  border: "1px solid #dceee1",
                  borderRadius: 15,
                  padding: 22,
                  marginTop: 20,
                }}
              >
                <h3 style={{ color: "#17452e", fontSize: 16, margin: "0 0 16px" }}>
                  Chuna DT SACCO Ltd
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                    <MapPin size={18} color="#16834b" />
                    <span>University of Nairobi, Main Campus</span>
                  </div>
                  <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
                    <Phone size={18} color="#16834b" />
                    <a href="tel:+254705951672" style={{ color: "#087443", textDecoration: "none" }}>
                      +254 705 951 672
                    </a>
                  </div>
                  <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
                    <Mail size={18} color="#16834b" />
                    <a href="mailto:chunasacco@uonbi.ac.ke" style={{ color: "#087443", textDecoration: "none" }}>
                      chunasacco@uonbi.ac.ke
                    </a>
                  </div>
                  <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
                    <Globe size={18} color="#16834b" />
                    <a
                      href="https://www.chunasacco.co.ke/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#087443", textDecoration: "none" }}
                    >
                      www.chunasacco.co.ke
                    </a>
                  </div>
                </div>
              </div>
            </Section>

            <div
              style={{
                background: "#f2f7f3",
                borderRadius: 12,
                padding: 18,
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <ShieldCheck size={21} color="#16834b" style={{ flexShrink: 0 }} />
              <p style={{ margin: 0, fontSize: 12.5, color: "#627168", lineHeight: 1.8 }}>
                These Terms of Service are intended to explain the conditions
                governing use of the Chuna SACCO public website. Separate
                agreements and policies may apply to specific SACCO products
                and services.
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

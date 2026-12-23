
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
  Info,
  Clock,
  BookOpen,
} from "lucide-react";

const sections = [
  { id: "introduction", title: "Introduction and Acceptance" },
  { id: "about-chuna", title: "About Chuna SACCO" },
  { id: "website-use", title: "Use of the Website" },
  { id: "website-information", title: "Website Information" },
  { id: "membership", title: "Membership Applications" },
  { id: "financial-services", title: "Financial Products and Services" },
  { id: "online-services", title: "Online Services and Security" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "privacy", title: "Privacy and Data Protection" },
  { id: "external-links", title: "External Links and Availability" },
  { id: "liability", title: "Liability and Governing Law" },
  { id: "changes-contact", title: "Changes and Contact Information" },
];

const Section = ({ id, number, title, children }) => (
  <section
    id={id}
    style={{
      scrollMarginTop: 110,
      marginBottom: 38,
      paddingBottom: 28,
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

const TermsOfService = () => {
  const lastUpdated = "23 December 2026";

  return (
    <div style={{ background: "#f7faf8", minHeight: "100vh" }}>

      {/* HERO SECTION */}
      <div
        style={{
          background:
            "linear-gradient(125deg, #073b27 0%, #087443 55%, #15945b 100%)",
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
            These terms explain the conditions that apply when accessing and
            using the Chuna DT SACCO website. Please read them carefully.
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
              <ShieldCheck size={15} />
              Chuna DT SACCO Ltd
            </span>

            <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Clock size={15} />
              Last updated: {lastUpdated}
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
        {/* INTRODUCTORY NOTICE */}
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

              <p
                style={{
                  margin: 0,
                  color: "#627168",
                  fontSize: 13.5,
                  lineHeight: 1.8,
                }}
              >
                These terms govern the use of the Chuna DT SACCO public
                website. Specific SACCO products, membership arrangements
                and digital services may be subject to separate agreements
                and conditions.
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(230px, 270px) 1fr",
            gap: 35,
            alignItems: "start",
          }}
        >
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
                  <span
                    style={{
                      color: "#169456",
                      fontWeight: 700,
                      minWidth: 18,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {section.title}

                  <ChevronRight
                    size={13}
                    style={{ marginLeft: "auto", flexShrink: 0 }}
                  />
                </a>
              ))}
            </nav>
          </aside>

          {/* TERMS CONTENT */}
          <main
            style={{
              background: "#ffffff",
              border: "1px solid #e7efe9",
              borderRadius: 16,
              padding: "35px clamp(18px, 4vw, 42px)",
              minWidth: 0,
            }}
          >
            <p
              style={{
                color: "#617066",
                fontSize: 14,
                lineHeight: 1.9,
                marginTop: 0,
              }}
            >
              Welcome to the Chuna DT SACCO website. By accessing or using
              this website, you agree to these Terms of Service. They should
              be read together with our Privacy Policy and any additional
              terms that apply to specific services.
            </p>

            <Section
              id="introduction"
              number="01"
              title="Introduction and Acceptance"
            >
              <p>
                Chuna DT SACCO Ltd (referred to as "Chuna SACCO", "the SACCO",
                "we", "our" or "us") provides this website to share
                information about the organisation, its activities,
                products and services.
              </p>

              <p>
                By browsing or using this website, you acknowledge that you
                have read and understood these terms and agree to comply
                with them. If you do not agree, you should discontinue
                using the website.
              </p>
            </Section>

            <Section
              id="about-chuna"
              number="02"
              title="About Chuna SACCO"
            >
              <p>
                Chuna DT SACCO Ltd is a deposit-taking savings and credit
                cooperative society. This website provides information
                about the SACCO, its activities and services available to
                members and prospective members.
              </p>

              <p>
                Visitors may contact the SACCO directly for clarification
                or additional information about its products and services.
              </p>
            </Section>

            <Section
              id="website-use"
              number="03"
              title="Use of the Website"
            >
              <p>
                You agree to use this website responsibly and for lawful
                purposes. You must not:
              </p>

              <ul style={{ paddingLeft: 22 }}>
                <li>Use the website for unlawful, fraudulent or misleading activities.</li>
                <li>Attempt to gain unauthorised access to the website, its systems or data.</li>
                <li>Introduce malicious software or harmful code.</li>
                <li>Interfere with the website's operation, security or availability.</li>
                <li>Misrepresent your identity or your relationship with Chuna SACCO.</li>
                <li>Copy, distribute or misuse website content without appropriate permission.</li>
              </ul>

              <p>
                You are responsible for ensuring that your use of the
                website complies with applicable laws.
              </p>
            </Section>

            <Section
              id="website-information"
              number="04"
              title="Website Information"
            >
              <p>
                We aim to provide information that is accurate, relevant
                and reasonably up to date. However, website content may
                change as products, services, policies and organisational
                arrangements are reviewed.
              </p>

              <p>
                Information published on this website is for general
                guidance. It should not be treated as a substitute for
                official product documents, written agreements or
                personalised financial advice.
              </p>

              <p>
                Please contact Chuna SACCO to confirm important information
                before relying on it.
              </p>
            </Section>

            <Section
              id="membership"
              number="05"
              title="Membership Applications"
            >
              <p>
                Information about membership is provided for general
                guidance. Submitting an enquiry or membership application
                through the website does not automatically make an
                applicant a member of Chuna SACCO.
              </p>

              <p>
                Membership is subject to applicable eligibility
                requirements, procedures and approval processes.
                Applicants are responsible for providing accurate and
                complete information.
              </p>
            </Section>

            <Section
              id="financial-services"
              number="06"
              title="Financial Products and Services"
            >
              <p>
                Information about savings products, loans, interest rates,
                fees and other financial services may be subject to change
                and should be confirmed with the SACCO.
              </p>

              <p>
                Publishing a financial product or service on this website
                does not guarantee eligibility, loan approval or automatic
                entitlement to that product or service.
              </p>

              <p>
                Applicable rates, fees, eligibility criteria and approval
                decisions are governed by the relevant SACCO policies,
                procedures and agreements.
              </p>
            </Section>

            <Section
              id="online-services"
              number="07"
              title="Online Services and Security"
            >
              <p>
                This website may contain links to digital banking
                platforms, payment channels or other online services.
                Such services may have separate terms, privacy notices
                and security requirements.
              </p>

              <p>
                Users should follow the applicable security instructions
                and keep passwords, PINs, one-time passwords and other
                confidential access credentials secure.
              </p>

              <p>
                Never share your confidential banking credentials with
                unauthorised persons.
              </p>
            </Section>

            <Section
              id="intellectual-property"
              number="08"
              title="Intellectual Property"
            >
              <p>
                Unless otherwise indicated, website content including
                text, graphics, logos, photographs, designs and other
                materials is owned by or used with permission by
                Chuna SACCO.
              </p>

              <p>
                You may view and use website content for personal,
                non-commercial and informational purposes. Reproduction,
                distribution, modification or commercial use of website
                materials requires appropriate authorisation, except
                where permitted by applicable law.
              </p>
            </Section>

            <Section
              id="privacy"
              number="09"
              title="Privacy and Data Protection"
            >
              <p>
                Chuna SACCO respects the privacy of individuals who
                interact with the organisation. Personal information is
                handled in accordance with applicable data protection
                laws, including the Data Protection Act, 2019, and our
                Privacy Policy.
              </p>

              <p>
                Our Privacy Policy explains how personal information
                may be collected, used, stored, shared and protected,
                and describes the rights available to individuals.
              </p>

              <a
                href="/privacy-policy"
                style={{
                  color: "#087443",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Read our Privacy Policy →
              </a>
            </Section>

            <Section
              id="external-links"
              number="10"
              title="External Links and Website Availability"
            >
              <p>
                This website may contain links to external websites
                operated by other organisations. These links are
                provided for convenience or additional information.
              </p>

              <p>
                Chuna SACCO does not control the content or privacy
                practices of external websites. Users should review
                the applicable terms and privacy information before
                using those websites.
              </p>

              <p>
                We aim to keep this website accessible, but uninterrupted
                availability cannot be guaranteed. Access may occasionally
                be affected by maintenance, technical problems, security
                measures or circumstances beyond our reasonable control.
              </p>
            </Section>

            <Section
              id="liability"
              number="11"
              title="Liability and Governing Law"
            >
              <p>
                To the extent permitted by applicable law, Chuna SACCO
                shall not be responsible for losses arising solely from
                improper use of this website, reliance on outdated
                general information without seeking confirmation, or
                interruptions caused by circumstances beyond its
                reasonable control.
              </p>

              <p>
                Nothing in these terms is intended to exclude or limit
                any legal responsibility or rights that cannot lawfully
                be excluded or limited under Kenyan law.
              </p>

              <p>
                These terms shall be interpreted in accordance with
                the laws of the Republic of Kenya.
              </p>
            </Section>

            <Section
              id="changes-contact"
              number="12"
              title="Changes and Contact Information"
            >
              <p>
                Chuna SACCO may update these terms from time to time
                to reflect changes in its website, services, practices
                or applicable legal requirements. Updated terms will
                be published on this page.
              </p>

              <p>
                If you have questions or concerns about these terms,
                please contact Chuna SACCO through its official
                communication channels.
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
                <h3
                  style={{
                    color: "#17452e",
                    fontSize: 16,
                    margin: "0 0 16px",
                  }}
                >
                  Chuna DT SACCO Ltd
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                    <MapPin size={18} color="#16834b" />
                    <span>University of Nairobi, Main Campus</span>
                  </div>

                  <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
                    <Phone size={18} color="#16834b" />
                    <a
                      href="tel:+254705951672"
                      style={{ color: "#087443", textDecoration: "none" }}
                    >
                      +254 705 951 672
                    </a>
                  </div>

                  <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
                    <Mail size={18} color="#16834b" />
                    <a
                      href="mailto:chunasacco@uonbi.ac.ke"
                      style={{ color: "#087443", textDecoration: "none" }}
                    >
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

            {/* FINAL NOTICE */}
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
              <ShieldCheck
                size={21}
                color="#16834b"
                style={{ flexShrink: 0 }}
              />

              <p
                style={{
                  margin: 0,
                  fontSize: 12.5,
                  color: "#627168",
                  lineHeight: 1.8,
                }}
              >
                These terms apply to the Chuna SACCO public website.
                Separate agreements and policies may apply to specific
                SACCO products and services.
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

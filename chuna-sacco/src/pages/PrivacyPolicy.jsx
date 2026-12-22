
import React from 'react';
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  FileText,
  Database,
  Eye,
  Share2,
  Clock,
  Cookie,
  Mail,
  Phone,
  MapPin,
  Scale,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Building2,
  Smartphone,
  Globe,
  BriefcaseBusiness
} from 'lucide-react';

const sections = [
  { id: 'introduction', title: '1. Introduction' },
  { id: 'who-we-are', title: '2. Who We Are' },
  { id: 'information-collected', title: '3. Information We Collect' },
  { id: 'collection-methods', title: '4. How We Collect Information' },
  { id: 'purposes', title: '5. How We Use Your Information' },
  { id: 'lawful-basis', title: '6. Lawful Basis for Processing' },
  { id: 'sharing', title: '7. Sharing Your Information' },
  { id: 'security', title: '8. Data Security' },
  { id: 'retention', title: '9. Data Retention' },
  { id: 'transfers', title: '10. International Transfers' },
  { id: 'cookies', title: '11. Cookies and Website Information' },
  { id: 'marketing', title: '12. Marketing and Communication' },
  { id: 'automated-decisions', title: '13. Automated Decision-Making' },
  { id: 'children', title: '14. Children and Vulnerable Persons' },
  { id: 'your-rights', title: '15. Your Data Protection Rights' },
  { id: 'exercise-rights', title: '16. Exercising Your Rights' },
  { id: 'breaches', title: '17. Personal Data Breaches' },
  { id: 'third-party-links', title: '18. Third-Party Websites' },
  { id: 'changes', title: '19. Changes to This Notice' },
  { id: 'contact', title: '20. Contact Us' }
];

const Section = ({ id, title, icon: Icon, children }) => (
  <section
    id={id}
    className="scroll-mt-28 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 mb-6"
  >
    <div className="flex items-start gap-4 mb-5">
      <div className="w-11 h-11 rounded-xl bg-green-50 text-green-700 flex items-center justify-center flex-shrink-0">
        <Icon size={22} />
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 pt-1">
        {title}
      </h2>
    </div>

    <div className="text-gray-600 leading-8 text-sm md:text-base space-y-4">
      {children}
    </div>
  </section>
);

const InfoCard = ({ icon: Icon, title, description }) => (
  <div className="bg-gray-50 border border-gray-100 rounded-xl p-5">
    <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center mb-3">
      <Icon size={20} />
    </div>
    <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 leading-6">{description}</p>
  </div>
);

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white">
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-green-400 opacity-10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-cyan-400 opacity-10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm font-semibold mb-7">
              <ShieldCheck size={17} />
              DATA PROTECTION AND PRIVACY
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Your Privacy.
              <span className="block text-green-300">
                Our Responsibility.
              </span>
            </h1>

            <p className="text-green-50 text-base md:text-lg leading-8 max-w-3xl mb-8">
              At UoN–Chuna DT SACCO Ltd, we recognise the importance of
              protecting your personal information. This notice explains
              how we collect, use, store, disclose and protect personal
              information when you interact with our SACCO, products,
              services and digital platforms.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#your-rights"
                className="inline-flex items-center gap-2 bg-white text-green-900 font-semibold px-6 py-3 rounded-lg hover:bg-green-50 transition"
              >
                Understand Your Rights
                <ChevronRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-white/40 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition"
              >
                Contact Us
                <Mail size={17} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTORY INFORMATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-green-100 text-green-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <LockKeyhole size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Protecting Your Personal Information
              </h2>

              <p className="text-gray-600 text-sm md:text-base leading-7">
                We are committed to handling personal information
                responsibly, transparently and in accordance with
                applicable data protection laws in Kenya, including
                the Data Protection Act, 2019 and its accompanying
                regulations.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <InfoCard
            icon={UserRound}
            title="Your Information"
            description="Understand what personal information may be collected when you use our services."
          />

          <InfoCard
            icon={ShieldCheck}
            title="Your Protection"
            description="Learn about the measures used to safeguard personal information."
          />

          <InfoCard
            icon={Eye}
            title="Your Rights"
            description="Understand your rights regarding access, correction and use of your information."
          />

          <InfoCard
            icon={Scale}
            title="Our Responsibility"
            description="Learn about our responsibilities under Kenya's data protection framework."
          />
        </div>

        {/* CONTENT LAYOUT */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* TABLE OF CONTENTS */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">
              <h2 className="font-bold text-gray-800 text-lg mb-2">
                On This Page
              </h2>

              <p className="text-gray-500 text-sm mb-5">
                Navigate to a section of our Privacy Notice.
              </p>

              <nav className="space-y-1 max-h-[65vh] overflow-y-auto pr-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-800 transition"
                  >
                    <span>{section.title}</span>
                    <ChevronRight size={15} className="flex-shrink-0" />
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* PRIVACY POLICY CONTENT */}
          <main className="lg:col-span-8">

            <Section
              id="introduction"
              title="Introduction"
              icon={ShieldCheck}
            >
              <p>
                UoN–Chuna DT SACCO Ltd (referred to in this notice as
                "Chuna SACCO", "we", "us" or "our") respects your right
                to privacy and is committed to protecting personal
                information entrusted to us.
              </p>

              <p>
                This Data Protection and Privacy Notice explains how
                personal information is handled when you visit our
                website, become a member, make enquiries, apply for
                financial products, use our services or otherwise
                interact with us.
              </p>

              <p>
                This notice applies to members, prospective members,
                guarantors, website visitors, employees, job applicants,
                suppliers, service providers and other individuals whose
                personal information we may process in connection
                with our activities.
              </p>

              <p>
                We are guided by the Constitution of Kenya, the
                Data Protection Act, 2019, the Data Protection
                (General) Regulations, 2021 and other applicable
                laws and regulatory requirements.
              </p>
            </Section>

            <Section
              id="who-we-are"
              title="Who We Are"
              icon={Building2}
            >
              <p>
                UoN–Chuna DT SACCO Ltd is a savings and credit
                cooperative society serving its members through
                savings, credit and related financial services.
              </p>

              <p>
                In relation to personal information for which we
                determine the purposes and means of processing,
                Chuna SACCO acts as a data controller and is
                responsible for ensuring that such information
                is handled in accordance with applicable law.
              </p>

              <p>
                Our services include Back Office Service Activities
                (BOSA), Front Office Service Activities (FOSA),
                membership services and supported digital channels.
              </p>
            </Section>

            <Section
              id="information-collected"
              title="Information We Collect"
              icon={Database}
            >
              <p>
                Depending on your relationship with us and the
                services you request, the information we may
                collect includes the following:
              </p>

              <h3 className="font-bold text-gray-800">
                A. Identification and personal details
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Full names and date of birth.</li>
                <li>National identification or passport details.</li>
                <li>Photographs and other identification information.</li>
                <li>Nationality and other relevant identification details.</li>
              </ul>

              <h3 className="font-bold text-gray-800">
                B. Contact information
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Telephone and mobile phone numbers.</li>
                <li>Email and postal addresses.</li>
                <li>Physical or residential address.</li>
                <li>Next-of-kin and emergency contact information where required.</li>
              </ul>

              <h3 className="font-bold text-gray-800">
                C. Financial and membership information
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Membership and account details.</li>
                <li>Savings, deposits, shares and contribution records.</li>
                <li>Loan applications, repayment records and outstanding balances.</li>
                <li>Financial statements and relevant transaction records.</li>
                <li>Guarantor information and loan security documentation where applicable.</li>
                <li>Payment and remittance information.</li>
              </ul>

              <h3 className="font-bold text-gray-800">
                D. Employment and professional information
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Employer and workplace details.</li>
                <li>Employee or payroll numbers where applicable.</li>
                <li>Employment status, income and supporting documents.</li>
                <li>Other information required to assess eligibility for services.</li>
              </ul>

              <h3 className="font-bold text-gray-800">
                E. Digital and technical information
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>IP addresses and device information where collected.</li>
                <li>Website usage and interaction information.</li>
                <li>Technical logs and security-related records.</li>
                <li>Information submitted through online forms and digital services.</li>
              </ul>

              <h3 className="font-bold text-gray-800">
                F. Other information
              </h3>

              <p>
                Where necessary and legally permitted, we may process
                additional information such as CCTV recordings,
                guarantor details, property or security documentation,
                and sensitive personal information required for a
                particular service or legal obligation.
              </p>

              <p>
                We aim to collect only information that is relevant
                and reasonably necessary for the purpose for which
                it is required.
              </p>
            </Section>

            <Section
              id="collection-methods"
              title="How We Collect Information"
              icon={FileText}
            >
              <p>
                We may collect personal information through different
                channels, including:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Membership registration and account-opening forms.</li>
                <li>Loan and financial product application forms.</li>
                <li>Visits to our offices and direct interactions with our staff.</li>
                <li>Telephone calls, emails, letters and other correspondence.</li>
                <li>Our official website and online application platforms.</li>
                <li>Mobile banking, internet banking and other authorised digital services.</li>
                <li>Help desk, customer support and service enquiries.</li>
                <li>Employment, internship and supplier application processes.</li>
              </ul>

              <p>
                Where permitted by law and necessary for a legitimate
                purpose, we may also obtain relevant information from
                authorised third parties, employers, guarantors,
                financial institutions, credit reference bureaus,
                regulators or publicly available sources.
              </p>
            </Section>

            <Section
              id="purposes"
              title="How We Use Your Information"
              icon={BriefcaseBusiness}
            >
              <p>
                We process personal information for legitimate,
                specified and lawful purposes, which may include:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Registering members and managing membership accounts.</li>
                <li>Providing savings, deposit, credit and loan services.</li>
                <li>Assessing loan applications and managing loan repayments.</li>
                <li>Processing contributions, payments and financial transactions.</li>
                <li>Verifying identity and preventing fraud or unauthorised activity.</li>
                <li>Communicating with members about their accounts and services.</li>
                <li>Meeting applicable legal, regulatory and reporting obligations.</li>
                <li>Responding to complaints, enquiries and service requests.</li>
                <li>Maintaining records for accounting, audit and operational purposes.</li>
                <li>Managing our website and improving digital services.</li>
                <li>Recruitment, human resource and supplier management where relevant.</li>
                <li>Establishing, exercising or defending legal claims.</li>
              </ul>

              <p>
                We will not use personal information for purposes
                that are incompatible with the purpose for which
                it was collected unless permitted by applicable law.
              </p>
            </Section>

            <Section
              id="lawful-basis"
              title="Lawful Basis for Processing"
              icon={Scale}
            >
              <p>
                We process personal information only where an
                appropriate legal basis exists under the Data
                Protection Act, 2019.
              </p>

              <p>Depending on the circumstances, these bases may include:</p>

              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Consent:</strong> Where you have freely
                  and expressly agreed to a particular use of
                  your information.
                </li>
                <li>
                  <strong>Contractual necessity:</strong> Where
                  processing is necessary to provide requested
                  SACCO services or fulfil an agreement with you.
                </li>
                <li>
                  <strong>Legal obligation:</strong> Where we
                  must process information to comply with
                  applicable laws and regulatory requirements.
                </li>
                <li>
                  <strong>Legitimate interests:</strong> Where
                  processing is necessary for legitimate
                  operational interests, provided your rights
                  and freedoms are not overridden.
                </li>
                <li>
                  <strong>Vital interests or public interest:</strong>
                  Where processing is permitted or required
                  under the relevant legal provisions.
                </li>
              </ul>

              <p>
                Where processing is based on consent, you may
                withdraw that consent, subject to applicable
                legal requirements. Withdrawal does not affect
                processing lawfully carried out before withdrawal.
              </p>
            </Section>

            <Section
              id="sharing"
              title="Sharing Your Information"
              icon={Share2}
            >
              <p>
                Chuna SACCO does not intend to sell personal
                information. We may disclose or share relevant
                information where necessary, lawful and
                appropriately authorised.
              </p>

              <p>Recipients may include:</p>

              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Government agencies, regulators and supervisory
                  authorities where disclosure is legally required.
                </li>
                <li>
                  Auditors, legal advisers and professional
                  service providers.
                </li>
                <li>
                  Financial institutions and payment service
                  providers involved in authorised transactions.
                </li>
                <li>
                  Credit reference bureaus where permitted by
                  applicable laws and relevant agreements.
                </li>
                <li>
                  Technology, hosting, communications and other
                  service providers processing information on
                  our behalf.
                </li>
                <li>
                  Guarantors, employers or other relevant parties
                  where necessary for a lawful SACCO service
                  or obligation.
                </li>
                <li>
                  Law enforcement agencies and courts where
                  disclosure is required or authorised by law.
                </li>
              </ul>

              <p>
                Where third parties process personal information
                on our behalf, appropriate contractual and other
                safeguards should be maintained to protect the
                information.
              </p>
            </Section>

            <Section
              id="security"
              title="Data Security"
              icon={LockKeyhole}
            >
              <p>
                We recognise the importance of protecting personal
                information against unauthorised access, loss,
                misuse, alteration, disclosure or destruction.
              </p>

              <p>
                Chuna SACCO is responsible for maintaining
                appropriate technical and organisational
                safeguards proportionate to the nature of the
                information and the risks associated with its
                processing.
              </p>

              <p>Such safeguards may include:</p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Access controls and authorised user permissions.</li>
                <li>Appropriate authentication and account management.</li>
                <li>Secure storage and handling of records.</li>
                <li>Security monitoring and incident management.</li>
                <li>Staff awareness and confidentiality requirements.</li>
                <li>Appropriate protection of digital systems and networks.</li>
              </ul>

              <p>
                While we take reasonable steps to protect
                information, no method of electronic transmission
                or storage is completely secure. We therefore
                cannot guarantee absolute security.
              </p>
            </Section>

            <Section
              id="retention"
              title="Data Retention"
              icon={Clock}
            >
              <p>
                We retain personal information only for as long
                as it is reasonably necessary to fulfil the
                purposes for which it was collected, subject
                to applicable legal, regulatory, contractual
                and operational requirements.
              </p>

              <p>
                The retention period may depend on the nature
                of the information, the type of service,
                applicable financial and audit requirements,
                ongoing transactions and the need to establish
                or defend legal claims.
              </p>

              <p>
                When personal information is no longer required,
                it should be securely deleted, destroyed or
                anonymised in accordance with applicable law
                and our records-management procedures.
              </p>
            </Section>

            <Section
              id="transfers"
              title="International Transfers"
              icon={Globe}
            >
              <p>
                Some technology and digital service providers
                may process or store information using
                infrastructure located outside Kenya.
              </p>

              <p>
                Where personal information is transferred
                outside Kenya, Chuna SACCO will be required
                to comply with the applicable provisions of
                the Data Protection Act, 2019 and ensure that
                the necessary legal conditions and safeguards
                are in place.
              </p>
            </Section>

            <Section
              id="cookies"
              title="Cookies and Website Information"
              icon={Cookie}
            >
              <p>
                Our website or associated digital services
                may use cookies and similar technologies
                to support website functionality, security
                and user experience.
              </p>

              <p>
                Cookies are small text files stored on a
                device when a website is accessed. Depending
                on their purpose, they may help remember
                preferences, support essential functionality
                or provide information about website usage.
              </p>

              <p>
                You can manage cookies through your browser
                settings. Disabling certain cookies may
                affect the availability or functionality
                of some website features.
              </p>

              <p>
                Where consent is required for non-essential
                cookies or similar technologies, the
                appropriate consent mechanism should be
                provided.
              </p>
            </Section>

            <Section
              id="marketing"
              title="Marketing and Communication"
              icon={Mail}
            >
              <p>
                We may communicate with members and other
                individuals regarding SACCO services,
                account matters, important notices and
                relevant service updates.
              </p>

              <p>
                Where we send direct marketing communications,
                we will comply with applicable data protection
                requirements. Where consent is required, it
                will be obtained before the relevant marketing
                activity.
              </p>

              <p>
                You may object to direct marketing or request
                that marketing communications stop.
                This does not prevent us from sending
                essential service, account, security or
                legally required notices.
              </p>
            </Section>

            <Section
              id="automated-decisions"
              title="Automated Decision-Making"
              icon={Database}
            >
              <p>
                Certain digital or financial processes may
                involve automated tools or systems to assist
                with processing information.
              </p>

              <p>
                Where a decision is made solely through
                automated processing and produces legal
                effects or similarly significant effects
                concerning you, applicable safeguards and
                rights under the Data Protection Act, 2019
                will apply.
              </p>

              <p>
                You may have the right to request
                reconsideration or a review in accordance
                with applicable law.
              </p>
            </Section>

            <Section
              id="children"
              title="Children and Vulnerable Persons"
              icon={UserRound}
            >
              <p>
                Where our services involve the personal
                information of children or individuals
                requiring assistance to exercise their
                rights, we will handle that information
                in accordance with applicable legal
                requirements.
              </p>

              <p>
                Where required by law, appropriate
                consent or authorisation from a parent,
                guardian or legally authorised
                representative will be obtained before
                processing personal information.
              </p>

              <p>
                We will apply additional care when
                handling sensitive personal information
                or information relating to vulnerable
                individuals.
              </p>
            </Section>

            <Section
              id="your-rights"
              title="Your Data Protection Rights"
              icon={ShieldCheck}
            >
              <p>
                Under the Data Protection Act, 2019,
                you have rights concerning your personal
                information, subject to applicable legal
                conditions and limitations.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">

                <InfoCard
                  icon={Eye}
                  title="Right to Be Informed"
                  description="To know how and why your personal information is being processed."
                />

                <InfoCard
                  icon={Database}
                  title="Right of Access"
                  description="To request access to personal information held about you."
                />

                <InfoCard
                  icon={FileText}
                  title="Right to Rectification"
                  description="To request correction of inaccurate, incomplete or misleading information."
                />

                <InfoCard
                  icon={LockKeyhole}
                  title="Right to Erasure"
                  description="To request deletion of personal information in circumstances provided by law."
                />

                <InfoCard
                  icon={AlertCircle}
                  title="Right to Object"
                  description="To object to certain processing of your personal information."
                />

                <InfoCard
                  icon={CheckCircle}
                  title="Right to Withdraw Consent"
                  description="To withdraw consent where processing is based on your consent."
                />

                <InfoCard
                  icon={Share2}
                  title="Right to Data Portability"
                  description="To request transfer of your personal information where the legal conditions apply."
                />

                <InfoCard
                  icon={Scale}
                  title="Rights Regarding Automated Decisions"
                  description="To exercise applicable safeguards where decisions are made solely through automated processing."
                />

              </div>

              <p>
                These rights are not absolute. Certain requests
                may be restricted where an applicable legal
                obligation, lawful retention requirement or
                other exemption applies.
              </p>
            </Section>

            <Section
              id="exercise-rights"
              title="Exercising Your Rights"
              icon={Mail}
            >
              <p>
                If you wish to exercise your data protection
                rights, request access to your information,
                correct an error or raise a privacy concern,
                please contact Chuna SACCO using the contact
                details provided below.
              </p>

              <p>
                To help us process your request, please
                provide sufficient information to identify
                the relevant records and describe the action
                you are requesting.
              </p>

              <p>
                We may need to verify your identity or
                authority before responding, particularly
                where the request concerns confidential
                financial or membership information.
              </p>

              <p>
                We will handle requests in accordance with
                the applicable legal requirements and
                response timelines.
              </p>

              <p>
                If you are dissatisfied with how your
                request or complaint has been handled,
                you may lodge a complaint with the
                Office of the Data Protection Commissioner
                (ODPC), Kenya.
              </p>

              <a
                href="https://www.odpc.go.ke/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-900"
              >
                Visit the Office of the Data Protection Commissioner
                <ExternalLink size={16} />
              </a>
            </Section>

            <Section
              id="breaches"
              title="Personal Data Breaches"
              icon={AlertCircle}
            >
              <p>
                A personal data breach may involve the
                accidental or unlawful loss, alteration,
                destruction, unauthorised disclosure of
                or access to personal information.
              </p>

              <p>
                Where a personal data breach occurs,
                Chuna SACCO will assess the incident and
                take appropriate steps in accordance with
                the Data Protection Act, 2019 and
                applicable regulations.
              </p>

              <p>
                Where notification is legally required,
                affected individuals and the Office of
                the Data Protection Commissioner will
                be notified within the applicable
                statutory requirements.
              </p>
            </Section>

            <Section
              id="third-party-links"
              title="Third-Party Websites and Services"
              icon={ExternalLink}
            >
              <p>
                Our website may contain links to third-party
                websites, applications or services, including
                external financial and digital platforms.
              </p>

              <p>
                These third parties may have their own
                privacy notices and data protection
                practices. Chuna SACCO does not control
                the privacy practices of independent
                third-party websites.
              </p>

              <p>
                We encourage you to review the relevant
                privacy information before submitting
                personal information through an external
                website or service.
              </p>
            </Section>

            <Section
              id="changes"
              title="Changes to This Notice"
              icon={FileText}
            >
              <p>
                We may update this Data Protection and
                Privacy Notice from time to time to
                reflect changes in our services,
                information-handling practices,
                technology or applicable legal
                requirements.
              </p>

              <p>
                The updated version will be made
                available on our official website.
                Where required, we will communicate
                material changes to affected individuals.
              </p>

              <p>
                We encourage you to review this page
                periodically to remain informed about
                how your personal information is handled.
              </p>
            </Section>

            <Section
              id="contact"
              title="Contact Us"
              icon={Phone}
            >
              <p>
                If you have questions about this notice,
                wish to exercise your data protection
                rights or would like to raise a concern
                about how your personal information
                is handled, please contact us:
              </p>

              <div className="bg-green-50 border border-green-100 rounded-2xl p-6 space-y-5">

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-lg text-green-700 flex items-center justify-center flex-shrink-0">
                    <Building2 size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">
                      UoN–Chuna DT SACCO Ltd
                    </h3>
                    <p className="text-gray-600 text-sm">
                      University of Nairobi, Main Campus, Kenya.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-lg text-green-700 flex items-center justify-center flex-shrink-0">
                    <Phone size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">
                      Telephone
                    </h3>
                    <a
                      href="tel:+254705951672"
                      className="text-green-800 hover:underline text-sm"
                    >
                      +254 705 951 672
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-lg text-green-700 flex items-center justify-center flex-shrink-0">
                    <Mail size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:chunasacco@uonbi.ac.ke?subject=Data%20Protection%20Enquiry"
                      className="text-green-800 hover:underline text-sm"
                    >
                      chunasacco@uonbi.ac.ke
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-lg text-green-700 flex items-center justify-center flex-shrink-0">
                    <Globe size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">
                      Website
                    </h3>
                    <a
                      href="https://www.chunasacco.co.ke/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-800 hover:underline text-sm"
                    >
                      www.chunasacco.co.ke
                    </a>
                  </div>
                </div>

              </div>

              <p className="text-xs text-gray-500">
                For official complaints concerning personal
                data protection, you may also contact the
                Office of the Data Protection Commissioner
                through its official website.
              </p>

              <a
                href="https://www.odpc.go.ke/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-900"
              >
                Office of the Data Protection Commissioner
                <ExternalLink size={16} />
              </a>
            </Section>

            {/* FINAL MESSAGE */}
            <div className="bg-gradient-to-r from-green-900 to-green-700 rounded-2xl p-8 text-white text-center mb-8">
              <ShieldCheck size={38} className="mx-auto mb-4 text-green-300" />

              <h2 className="text-2xl font-bold mb-3">
                Your Trust Matters to Us
              </h2>

              <p className="text-green-50 text-sm md:text-base leading-7 max-w-2xl mx-auto">
                At Chuna DT SACCO, we recognise that protecting
                your personal information is an important part
                of maintaining your trust. We remain committed
                to responsible and lawful handling of the
                information entrusted to us.
              </p>
            </div>

          </main>
        </div>
      </section>

    </div>
  );
}

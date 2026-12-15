import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction and Data Controller",
    content: (
      <>
        <p>
          This Privacy Policy explains how RivalBet ("RivalBet", "we", "us",
          or "our") collects, uses, stores, shares, and protects personal
          information when you visit our website, create an account, or use
          our football challenge platform and related services.
        </p>
        <p>
          RivalBet is a football fan-challenge platform that allows eligible
          users to create propositions about football fixtures and participate
          by opposing another user's proposition. The Platform may also
          provide account profiles, wallet services, transaction records,
          challenge history, and payment functionality.
        </p>
        <p>
          Our proposed data controller details are:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Legal entity: [REGISTERED COMPANY NAME]</li>
          <li>Company registration number: [COMPANY REGISTRATION NUMBER]</li>
          <li>Registered address: [REGISTERED BUSINESS ADDRESS]</li>
          <li>Privacy contact: [PRIVACY EMAIL ADDRESS]</li>
          <li>Data protection contact: [DATA PROTECTION OFFICER / CONTACT]</li>
        </ul>
        <p>
          We intend to handle personal information in accordance with the
          Nigeria Data Protection Act 2023 and other applicable data protection
          laws.
        </p>
      </>
    ),
  },
  {
    id: "information",
    title: "Information We Collect",
    content: (
      <>
        <h3 className="font-semibold text-white">Account and identity data</h3>
        <p>
          We may collect your name, username, email address, phone number,
          profile information, account identifier, profile picture, age or
          identity verification information, and information you provide when
          contacting support.
        </p>
        <p>
          We use Better Auth or equivalent authentication infrastructure to
          support registration, login, session management, and account
          security. Authentication records may include session identifiers,
          authentication events, and security-related metadata.
        </p>

        <h3 className="font-semibold text-white">Wallet and transaction data</h3>
        <p>
          When you use wallet functionality, we may collect and maintain your
          wallet identifier, currency, available balance, reserved balance,
          deposits, withdrawals, credits, debits, challenge stake reservations,
          releases, refunds, rewards, transaction references, statuses, and
          timestamps.
        </p>
        <p>
          We may maintain wallet and transaction records separately from
          profile information to support accurate accounting, transaction
          reconciliation, fraud prevention, and dispute resolution.
        </p>

        <h3 className="font-semibold text-white">Challenge and activity data</h3>
        <p>
          We may collect challenge creator and participant identifiers,
          fixture identifiers, market and selection information, stake
          amounts, participation sides, matching status, unmatched stake
          information, settlement outcomes, and relevant timestamps.
        </p>

        <h3 className="font-semibold text-white">Device and technical data</h3>
        <p>
          We may collect IP addresses, browser information, device and
          operating system details, session cookies, pages visited, platform
          interactions, diagnostic information, error logs, and security
          events.
        </p>

        <h3 className="font-semibold text-white">Football fixture information</h3>
        <p>
          We may obtain fixture information from third-party football data
          providers, including team names and logos, league details, kickoff
          times, match status, match minute, scores, events, and statistics.
          This information is used to display fixtures and determine challenge
          outcomes.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How We Use Your Information",
    content: (
      <>
        <p>We may use personal information to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Create, authenticate, and manage user accounts.</li>
          <li>Maintain profiles and associated wallet records.</li>
          <li>Enable challenge creation, opposition, matching, and settlement.</li>
          <li>Reserve, release, credit, and debit authorised wallet transactions.</li>
          <li>Verify deposits, withdrawals, and payment outcomes.</li>
          <li>Prevent fraud, duplicate transactions, abuse, and unauthorised access.</li>
          <li>Investigate complaints and resolve transaction disputes.</li>
          <li>Maintain platform security, reliability, and performance.</li>
          <li>Meet legal, tax, accounting, and regulatory obligations.</li>
          <li>Communicate account, security, service, and transaction notices.</li>
          <li>Send promotional communications where legally permitted.</li>
        </ul>
        <p>
          We will not use personal information for incompatible purposes
          without an appropriate legal basis and any notice or consent required
          by law.
        </p>
      </>
    ),
  },
  {
    id: "legal-basis",
    title: "Legal Bases for Processing",
    content: (
      <>
        <p>Where applicable, we rely on the following lawful bases:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-white">Contract:</strong> To provide
            services you request, including accounts, wallets, and challenges.
          </li>
          <li>
            <strong className="text-white">Legal obligation:</strong> To meet
            applicable legal, regulatory, accounting, and reporting duties.
          </li>
          <li>
            <strong className="text-white">Legitimate interests:</strong> To
            secure the Platform, prevent fraud, administer services, and
            protect users, where those interests do not override your rights.
          </li>
          <li>
            <strong className="text-white">Consent:</strong> For processing
            activities where consent is the appropriate legal basis, including
            certain optional communications or technologies.
          </li>
        </ul>
        <p>
          Where processing relies on consent, you may withdraw that consent.
          Withdrawal does not affect processing lawfully carried out before
          withdrawal.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "How We Share Information",
    content: (
      <>
        <p>We do not sell personal information.</p>
        <p>
          We may share relevant information with service providers that help
          us operate RivalBet, including:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Authentication and account security providers, including Better Auth infrastructure.</li>
          <li>Database, cloud hosting, infrastructure, and security providers.</li>
          <li>Email, communications, analytics, and customer support providers.</li>
          <li>Football fixture and sports data providers.</li>
          <li>Payment processors and financial service providers.</li>
        </ul>
        <p>
          These providers may process information on our behalf under
          appropriate contractual and security arrangements.
        </p>
        <h3 className="font-semibold text-white">Payment providers</h3>
        <p>
          When payment functionality is enabled, RivalBet may work with
          Paystack or another approved payment provider to process deposits,
          withdrawals, refunds, payment confirmations, and related
          transactions. Information shared may include transaction references,
          amounts, payment status, and relevant customer or account details.
        </p>
        <p>
          Payment providers may process information under their own privacy
          policies and terms. RivalBet will only enable a provider for
          activities that the provider has approved and that are permitted by
          applicable law.
        </p>
        <h3 className="font-semibold text-white">Other users</h3>
        <p>
          Certain challenge information may be visible to other users, such as
          the challenge proposition, fixture information, displayed stake
          information, and participation status. We do not intend to expose
          private credentials, confidential contact details, or complete
          payment information on public challenge pages.
        </p>
        <h3 className="font-semibold text-white">Legal disclosures</h3>
        <p>
          We may disclose information to courts, regulators, law enforcement,
          or other authorised parties where required by law or reasonably
          necessary to investigate fraud, protect users, enforce our rights,
          or defend legal claims.
        </p>
      </>
    ),
  },
  {
    id: "international",
    title: "International Data Transfers",
    content: (
      <p>
        Some service providers may store or process information outside
        Nigeria. Where personal information is transferred internationally,
        we will take steps required by applicable data protection law to
        ensure an appropriate legal basis and suitable safeguards are in
        place.
      </p>
    ),
  },
  {
    id: "retention",
    title: "Data Retention",
    content: (
      <>
        <p>
          We retain personal information only for as long as reasonably
          necessary for the purposes for which it was collected, including
          providing services, maintaining accounts, processing transactions,
          resolving disputes, preventing fraud, and meeting legal obligations.
        </p>
        <p>
          Wallet, transaction, and challenge records may need to be retained
          after account closure for legal, accounting, regulatory, audit, or
          dispute-resolution purposes.
        </p>
        <p>
          Our proposed retention schedule will be documented in our internal
          data retention policy: [INSERT RETENTION PERIODS AND SCHEDULE].
          When information is no longer required, we will take reasonable
          steps to delete, anonymise, or securely dispose of it, subject to
          lawful retention requirements.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and Similar Technologies",
    content: (
      <>
        <p>RivalBet may use cookies and similar technologies to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Keep users signed in and maintain secure sessions.</li>
          <li>Protect accounts and detect suspicious activity.</li>
          <li>Remember preferences and settings.</li>
          <li>Understand platform performance and diagnose errors.</li>
          <li>Support optional analytics and other features where enabled.</li>
        </ul>
        <p>
          Essential cookies may be necessary for the Platform to function.
          Where consent is required for non-essential cookies, we will provide
          appropriate notice and controls. Disabling essential cookies may
          affect some features.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Information Security",
    content: (
      <>
        <p>
          We use reasonable technical and organisational measures designed to
          protect information against unauthorised access, alteration,
          disclosure, loss, or destruction.
        </p>
        <p>
          Measures may include access controls, authentication safeguards,
          encryption where appropriate, transaction verification, security
          monitoring, backups, and restricted internal access.
        </p>
        <p>
          No internet-based service can guarantee absolute security. You are
          responsible for keeping your credentials and devices secure. Please
          notify us promptly if you suspect unauthorised access to your account.
        </p>
        <p>
          Where a personal data breach occurs, we will take the steps required
          by applicable law, including notifications to regulators and
          affected individuals where required.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your Data Protection Rights",
    content: (
      <>
        <p>Subject to applicable law, you may have the right to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Request access to personal information we hold about you.</li>
          <li>Request correction of inaccurate or incomplete information.</li>
          <li>Request deletion where legally permissible.</li>
          <li>Request restriction of certain processing activities.</li>
          <li>Object to certain processing activities.</li>
          <li>Withdraw consent where processing relies on consent.</li>
          <li>Request a portable copy of qualifying information.</li>
          <li>Challenge qualifying automated decisions.</li>
          <li>Lodge a complaint with the Nigeria Data Protection Commission.</li>
        </ul>
        <p>
          Some records may need to be retained where required by law or
          reasonably necessary to complete transactions, prevent fraud, or
          resolve disputes.
        </p>
        <p>
          To exercise your rights, contact [PRIVACY EMAIL ADDRESS]. We may
          need to verify your identity before responding.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children's Privacy and Age Restrictions",
    content: (
      <p>
        RivalBet is intended only for individuals who are at least 18 years
        old and legally permitted to use the service in their jurisdiction.
        We do not knowingly permit underage persons to create accounts or
        participate in real-money challenges. If we identify an underage
        account, we may restrict or close it and take appropriate steps
        concerning its information and associated funds in accordance with
        applicable law.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-Party Websites and Services",
    content: (
      <p>
        The Platform may contain links to third-party websites, payment
        providers, or other services. We are not responsible for the privacy
        practices, security, or content of services we do not operate. You
        should review their privacy policies and terms before providing
        information to them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Privacy Policy",
    content: (
      <p>
        We may update this Policy to reflect changes in our services,
        technology, data practices, or legal obligations. Where a change is
        material, we will take reasonable steps to notify users through the
        Platform or another appropriate channel. The latest version will be
        published on this page with its updated effective date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and Complaints",
    content: (
      <>
        <p>For privacy questions, requests, or complaints, contact:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Legal entity: [REGISTERED COMPANY NAME]</li>
          <li>Registered address: [REGISTERED BUSINESS ADDRESS]</li>
          <li>Privacy email: [PRIVACY EMAIL ADDRESS]</li>
          <li>Data protection contact: [DPO / DATA PROTECTION CONTACT]</li>
        </ul>
        <p>
          You may also lodge a complaint with the Nigeria Data Protection
          Commission where you believe your personal information has been
          processed in violation of applicable data protection law.
        </p>
        <p>
          This Privacy Policy should be read together with the RivalBet Terms
          of Use.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="Understand how RivalBet collects, uses, protects, and manages your personal information."
      effectiveDate="[EFFECTIVE DATE]"
      lastUpdated="[LAST UPDATED DATE]"
      sections={sections}
    />
  );
}
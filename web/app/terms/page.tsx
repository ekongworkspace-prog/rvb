import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Introduction and Acceptance",
    content: (
      <>
        <p>
          These Terms of Use ("Terms") govern your access to and use of the
          RivalBet website, applications, wallet features, football challenge
          services, and related features (collectively, the "Platform").
        </p>
        <p>
          RivalBet is operated by [REGISTERED COMPANY NAME], a company
          registered under the laws of [COUNTRY], with registration number
          [COMPANY REGISTRATION NUMBER] and registered address at
          [REGISTERED BUSINESS ADDRESS].
        </p>
        <p>
          By creating an account or using the Platform, you agree to these
          Terms and the RivalBet Privacy Policy. If you do not agree, you
          must not use the Platform.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility, Regulation, and Restricted Locations",
    content: (
      <>
        <p>
          RivalBet is a peer-to-peer football fan-challenge platform involving
          propositions, committed stakes, opposing participation, and
          potential rewards. Depending on the jurisdiction and the way the
          service operates, these activities may be classified as betting,
          gaming, gambling, or another regulated activity.
        </p>
        <p>
          RivalBet will only offer real-money challenge functionality in
          jurisdictions where the activity is lawful and all required
          regulatory approvals, licences, registrations, and payment-provider
          approvals have been obtained.
        </p>
        <p>
          The availability of the website does not mean that real-money
          participation is lawful in every location. You are responsible for
          ensuring that your use of the Platform is permitted where you are
          located.
        </p>
        <h3 className="font-semibold text-white">Age requirement</h3>
        <p>
          You must be at least 18 years old to register for or participate in
          real-money challenges. We may request age, identity, or other
          verification where required by law or our compliance procedures.
        </p>
        <h3 className="font-semibold text-white">Regulatory information</h3>
        <ul className="list-disc space-y-2 pl-6">
          <li>Operating jurisdictions: [LIST APPROVED JURISDICTIONS].</li>
          <li>Regulatory authority: [RELEVANT REGULATOR].</li>
          <li>Licence or approval number: [LICENCE / APPROVAL NUMBER].</li>
          <li>Licence status: [INSERT STATUS AND CONDITIONS].</li>
        </ul>
        <p>
          We may restrict access, deposits, withdrawals, challenge creation,
          or participation where required by law, licensing conditions, or
          payment-provider restrictions. You must not attempt to bypass
          location, age, identity, or other eligibility controls.
        </p>
      </>
    ),
  },
  {
    id: "platform",
    title: "About RivalBet",
    content: (
      <>
        <p>
          RivalBet allows eligible users to create football challenges based
          on a selected fixture, market, proposition, and stake. Other eligible
          users may participate by taking the opposing side of the proposition.
        </p>
        <p>
          RivalBet is designed around peer-to-peer opposing propositions
          rather than a conventional fixed-odds sportsbook. The Platform
          facilitates challenge creation, matching, wallet accounting, and
          settlement according to the rules displayed.
        </p>
        <p>
          Features may include public fixture browsing, challenge listings,
          challenge details, account profiles, wallet balances, transaction
          history, and participant information.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "User Accounts and Security",
    content: (
      <>
        <p>
          You may need an account to create or participate in challenges and
          access wallet features. You agree to provide accurate information
          and keep your account details current.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Keep your login credentials confidential.</li>
          <li>Do not share, sell, transfer, or permit unauthorised use of your account.</li>
          <li>Notify us promptly if you suspect unauthorised access.</li>
          <li>Do not create multiple accounts to bypass Platform restrictions.</li>
          <li>Cooperate with reasonable identity, age, and security checks.</li>
        </ul>
        <p>
          You are responsible for activity carried out through your account,
          subject to applicable law. We may suspend or restrict accounts where
          we reasonably suspect fraud, identity misuse, security risks, or a
          breach of these Terms.
        </p>
      </>
    ),
  },
  {
    id: "creating",
    title: "Creating a Challenge",
    content: (
      <>
        <p>An eligible user may create a challenge by selecting:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>A football fixture available on RivalBet.</li>
          <li>A supported challenge market.</li>
          <li>A selection or proposition within that market.</li>
          <li>A stake amount accepted by the Platform.</li>
        </ul>
        <p>
          Supported markets may include full-time result, half-time result,
          total goals, and both teams to score. Available selections and
          markets may change as the Platform develops.
        </p>
        <p>
          The Platform will display the relevant fixture, proposition, stake,
          and applicable fee or reward information before confirmation.
          Creating a challenge is subject to account eligibility, fixture
          availability, wallet balance, stake limits, and successful
          transaction processing.
        </p>
        <p>
          Once successfully created, the creator's stake is reserved from
          their available wallet balance. Reserved funds cannot be used for
          other purposes until released, matched, refunded, or settled under
          these Terms.
        </p>
      </>
    ),
  },
  {
    id: "opposing",
    title: "Opposing a Challenge",
    content: (
      <>
        <p>
          Other eligible users may oppose an open challenge by taking the
          opposing interpretation displayed by RivalBet.
        </p>
        <p>
          The opposing proposition is the logical opposite of the creator's
          proposition. For example:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Arsenal to win — Arsenal not to win.</li>
          <li>Arsenal to draw — Arsenal not to draw.</li>
          <li>Arsenal to lose — Arsenal not to lose.</li>
        </ul>
        <p>
          The opposing proposition may include more than one possible match
          result. It represents the logical opposite of the original selection,
          not necessarily one specific alternative result.
        </p>
        <p>
          You cannot oppose your own challenge. Unless RivalBet expressly
          introduces another rule, each user may participate only once in a
          particular challenge. Duplicate participation and attempts to
          bypass this restriction through multiple accounts are prohibited.
        </p>
        <p>
          When an opposition is successfully accepted, the opposing user's
          stake is reserved from their available wallet balance.
        </p>
      </>
    ),
  },
  {
    id: "matching",
    title: "Stake Matching and Multiple Opponents",
    content: (
      <>
        <p>
          RivalBet supports one creator stake that may be matched collectively
          by multiple opposing participants. Each opposing contribution is
          matched against the creator's remaining unmatched stake.
        </p>
        <p>For example:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Creator opens a challenge with ₦10,000.</li>
          <li>First opponent contributes ₦3,000.</li>
          <li>Second opponent contributes ₦2,000.</li>
          <li>A further opponent may contribute the remaining ₦5,000.</li>
        </ul>
        <p>
          The total opposing stake cannot exceed the creator's remaining
          unmatched stake. A challenge may be partially matched before it
          becomes fully matched.
        </p>
        <p>
          The Platform will display relevant matched and unmatched amounts.
          A user must not assume a challenge is fully matched until the
          Platform confirms that status.
        </p>
      </>
    ),
  },
  {
    id: "status",
    title: "Challenge Status and Live Fixtures",
    content: (
      <>
        <p>Challenge financial statuses may include:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong className="text-white">OPEN:</strong> Available for opposition, subject to remaining unmatched stake and fixture eligibility.</li>
          <li><strong className="text-white">FULLY_MATCHED:</strong> The creator's stake has been fully matched.</li>
          <li><strong className="text-white">CANCELLED:</strong> The challenge has been cancelled under the applicable rules.</li>
        </ul>
        <p>
          A challenge's financial status is separate from the football
          fixture's match status. A fixture may be live while a challenge
          remains available for opposition.
        </p>
        <p>
          Where enabled by RivalBet, challenges may be created or opposed
          during live play, including stoppage time, extra time, and penalties,
          provided the fixture has not reached a status that prevents further
          participation.
        </p>
        <p>
          Unless the displayed market rules expressly state otherwise, a
          proposition is evaluated against the applicable match outcome,
          including scores and events recorded before a participant joined.
          A live challenge is not automatically a prediction of only what
          happens after the time of participation.
        </p>
        <p>
          Once a fixture is finished or otherwise made unavailable by
          RivalBet, new opposing participation will not be accepted for that
          fixture. Previously accepted stakes remain subject to the
          settlement, cancellation, and refund rules.
        </p>
      </>
    ),
  },
  {
    id: "wallet",
    title: "Wallet and Reserved Funds",
    content: (
      <>
        <p>
          RivalBet may provide an internal wallet associated with your user
          account. The wallet records available balances and authorised
          transactions relating to deposits, withdrawals, challenge stakes,
          reservations, releases, rewards, fees, refunds, and adjustments.
        </p>
        <p>
          For naira transactions, internal monetary amounts may be maintained
          in kobo to support accurate accounting.
        </p>
        <h3 className="font-semibold text-white">Reserved funds</h3>
        <p>
          When you create or oppose a challenge, the relevant stake may be
          reserved from your available balance. Reserved funds are not
          available for withdrawal or other wallet uses while committed to
          that challenge.
        </p>
        <h3 className="font-semibold text-white">Wallet records</h3>
        <p>
          Your wallet balance is based on RivalBet's internal transaction
          records. You should review your wallet and transaction history and
          report suspected errors or unauthorised activity promptly.
        </p>
        <p>
          We may investigate and correct demonstrable accounting or technical
          errors. You must not manipulate balances, exploit system errors,
          reverse authorised transactions improperly, or use another person's
          payment method without permission.
        </p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Deposits, Withdrawals, and Payment Providers",
    content: (
      <>
        <p>
          Where payment functionality is enabled, RivalBet may allow users to
          deposit funds into their wallets and request withdrawals through
          supported payment methods.
        </p>
        <p>
          Proposed payment provider: [PAYMENT PROVIDER, INCLUDING PAYSTACK].
          Payment functionality will only be enabled after the provider has
          approved the relevant RivalBet business model and the activity is
          lawful in the applicable jurisdiction.
        </p>
        <h3 className="font-semibold text-white">Deposits</h3>
        <p>
          Deposits may be subject to provider availability, verification,
          transaction limits, fraud checks, processing times, and applicable
          banking or payment network rules. A deposit will only be treated as
          available wallet funds after the relevant payment process confirms
          it and RivalBet records the transaction.
        </p>
        <h3 className="font-semibold text-white">Withdrawals</h3>
        <p>
          Withdrawals may be subject to identity verification, available
          withdrawable balance, payment-provider processing, security checks,
          and legal requirements. Funds reserved for active challenges are
          not available for withdrawal until released or otherwise processed.
        </p>
        <h3 className="font-semibold text-white">Third-party payment terms</h3>
        <p>
          Payment providers operate under their own terms, policies, and
          processing rules. You may be required to provide information to
          them or accept their terms. RivalBet does not control a provider's
          banking partners, processing decisions, or service availability.
        </p>
        <h3 className="font-semibold text-white">Reversals and chargebacks</h3>
        <p>
          If a deposit is reversed, disputed, charged back, or determined to
          be unauthorised, we may investigate and take reasonable action,
          including restricting the account or correcting the transaction
          record, subject to applicable law.
        </p>
        <p>
          Payment provider details and approval status: [INSERT PROVIDER
          AGREEMENT, APPROVAL STATUS, AND SUPPORTED PAYMENT METHODS].
        </p>
      </>
    ),
  },
  {
    id: "fees",
    title: "Fees, Deductions, and Rewards",
    content: (
      <>
        <p>
          RivalBet's proposed fee is a combined platform and
          payment-processing charge of <strong className="text-white">5% of the total matched stake pool</strong>.
          This is intended to cover the platform and payment-processing
          costs, rather than automatically applying a separate 5% platform
          fee plus another 5% gateway fee.
        </p>
        <p>Illustrative example for a fully matched challenge:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Creator stake: ₦1,000,000.</li>
          <li>Total opposing stake: ₦1,000,000.</li>
          <li>Total matched stake pool: ₦2,000,000.</li>
          <li>Combined 5% charge: ₦100,000.</li>
          <li>Illustrative net reward pool: ₦1,900,000.</li>
        </ul>
        <p>
          The actual fee, net reward, and any applicable deductions will be
          displayed or made available before you confirm participation.
          Where multiple opposing users participate, the Platform will apply
          the relevant allocation and settlement rules displayed for that
          challenge.
        </p>
        <p>
          Any additional charge not included in the combined fee, including
          applicable taxes, bank charges, or lawful regulatory deductions,
          will be disclosed where required before the relevant transaction.
        </p>
        <p>
          Fee rate and calculation: [CONFIRM FINAL FEE SCHEDULE AND
          REGULATORY TREATMENT]. Changes will apply prospectively and will
          not retrospectively alter completed transactions except where
          necessary to correct an error or comply with law.
        </p>
      </>
    ),
  },
  {
    id: "settlement",
    title: "Match Results and Challenge Settlement",
    content: (
      <>
        <p>
          Challenge outcomes are determined by the market and proposition
          selected when the challenge was created.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Full-time result: the official full-time match result.</li>
          <li>Half-time result: the official half-time match result.</li>
          <li>Total goals: total goals scored by both teams at full-time.</li>
          <li>Both teams to score: whether both teams scored by full-time.</li>
        </ul>
        <p>
          For live challenges, the applicable outcome includes match events
          and scores recorded before the participant joined, unless the
          displayed market rules expressly state otherwise.
        </p>
        <h3 className="font-semibold text-white">Result verification</h3>
        <p>
          RivalBet may obtain fixture information and results from third-party
          football data providers and other reliable or official sources.
          We will take reasonable steps to verify relevant results before
          settlement.
        </p>
        <p>
          If a score, event, match status, or result is missing, inconsistent,
          delayed, or disputed, settlement may be delayed while the
          information is checked. An unavailable or unverified result will
          not automatically be treated as a confirmed score.
        </p>
        <h3 className="font-semibold text-white">Settlement corrections</h3>
        <p>
          A verified settlement will ordinarily be treated as final. However,
          RivalBet may review and correct a settlement where there is a
          demonstrable data error, fraud, system malfunction, official result
          correction, or other exceptional circumstance. Any correction will
          be recorded in the relevant transaction history.
        </p>
      </>
    ),
  },
  {
    id: "cancel-refund",
    title: "Cancellations, Unmatched Stakes, and Refunds",
    content: (
      <>
        <p>
          A challenge may be cancelled or closed in circumstances permitted
          by the Platform, including where it remains unmatched or its
          fixture becomes unavailable.
        </p>
        <p>
          Any unmatched portion of the creator's stake may be released in
          accordance with the applicable cancellation, closure, or fixture
          rules. Matched stakes may remain reserved until the challenge is
          settled or a refund is authorised.
        </p>
        <p>
          Where a fixture is abandoned, cancelled, postponed, or otherwise
          does not produce a suitable result, RivalBet may suspend settlement
          and apply the relevant refund or voiding procedure.
        </p>
        <p>
          The treatment of rescheduled fixtures, abandoned matches, and
          administrative results will depend on the applicable market rules
          and reliable official information.
        </p>
        <p>
          Cancelling a challenge does not automatically release funds that
          have already been matched or committed to another participant.
          Relevant releases, refunds, and adjustments will be recorded in
          the wallet transaction history.
        </p>
      </>
    ),
  },
  {
    id: "responsible",
    title: "Responsible Participation",
    content: (
      <>
        <p>
          Real-money challenges involve financial risk. You should only
          participate with funds you can afford to lose.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Do not borrow money to participate.</li>
          <li>Do not use another person's funds without permission.</li>
          <li>Do not attempt to recover losses by increasing stakes recklessly.</li>
          <li>Do not participate where prohibited by law or applicable restrictions.</li>
          <li>Do not allow an underage person to access your account.</li>
        </ul>
        <p>
          RivalBet intends to provide appropriate responsible participation
          controls, which may include account limits, cooling-off measures,
          self-exclusion, and access restrictions where required by law or
          adopted by the Platform.
        </p>
        <p>
          Responsible participation contact and support arrangements:
          [INSERT RESPONSIBLE GAMING CONTACT AND PROCEDURES].
        </p>
      </>
    ),
  },
  {
    id: "prohibited",
    title: "Prohibited Conduct",
    content: (
      <>
        <p>You must not:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Provide false or misleading account information.</li>
          <li>Create multiple accounts to bypass participation restrictions.</li>
          <li>Use another person's identity, account, or payment method without authorisation.</li>
          <li>Manipulate challenge matching, results, or settlement.</li>
          <li>Submit fraudulent deposits, withdrawals, or payment disputes.</li>
          <li>Alter or attempt to manipulate wallet balances or transaction records.</li>
          <li>Use bots or automated methods to interfere with the Platform.</li>
          <li>Collude with users to manipulate outcomes or transactions.</li>
          <li>Interfere with Platform security or third-party integrations.</li>
          <li>Use RivalBet for money laundering, fraud, or unlawful activity.</li>
          <li>Harass, threaten, defraud, or abuse other users.</li>
          <li>Bypass age, location, identity, or regulatory restrictions.</li>
        </ul>
        <p>
          We may investigate suspected violations and take appropriate action,
          including restricting participation, suspending accounts, cancelling
          activity, or reporting suspected unlawful conduct where required.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Third-Party Services and Football Data",
    content: (
      <p>
        RivalBet may rely on third-party providers for football fixtures,
        scores, match events, authentication, hosting, communications, and
        payment processing. Third-party services may be delayed, unavailable,
        inaccurate, or discontinued. We do not control their systems or
        guarantee uninterrupted availability. Where third-party information
        affects a challenge outcome, we will apply the verification and
        settlement procedures described in these Terms.
      </p>
    ),
  },
  {
    id: "intellectual",
    title: "Intellectual Property",
    content: (
      <p>
        The RivalBet name, branding, website design, software, platform
        features, text, graphics, and materials owned by RivalBet are
        protected by applicable intellectual property laws. You may use the
        Platform for its intended personal purposes. You must not copy,
        reproduce, distribute, modify, reverse engineer, or commercially
        exploit RivalBet materials without permission, except where permitted
        by law. Football club names, logos, competition marks, and other
        third-party materials may belong to their respective owners. Their
        appearance does not necessarily imply sponsorship or endorsement.
      </p>
    ),
  },
  {
    id: "suspension",
    title: "Suspension, Termination, and Account Closure",
    content: (
      <>
        <p>
          You may stop using RivalBet and request account closure by contacting
          us. We may suspend, restrict, or terminate access where you breach
          these Terms, we reasonably suspect fraud or unlawful activity, your
          account presents a security or compliance risk, or we are required
          to act by law, a regulator, or a payment provider.
        </p>
        <p>
          Closing an account does not automatically cancel outstanding
          challenges, erase transaction records, or release reserved funds.
          We will handle outstanding balances, reserved stakes, pending
          transactions, and record retention in accordance with these Terms
          and applicable law.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    title: "Platform Availability and Changes",
    content: (
      <p>
        We aim to keep RivalBet available and reliable but do not guarantee
        uninterrupted access. Maintenance, network failures, third-party
        outages, football data delays, security incidents, or circumstances
        outside our reasonable control may affect availability. We may update,
        suspend, or discontinue features where reasonably necessary for
        security, operational, legal, or regulatory reasons. Where practical,
        we will provide notice of material changes.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers and Limitation of Liability",
    content: (
      <>
        <p>
          To the extent permitted by applicable law, the Platform is provided
          on an "as available" basis. We do not guarantee that it will always
          be uninterrupted, error-free, or compatible with every device or
          browser.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability that cannot
          lawfully be excluded or limited. To the extent permitted by law,
          RivalBet will not be liable for indirect or consequential losses
          arising from circumstances outside our reasonable control,
          including third-party service interruptions, network failures, or
          inaccurate third-party information.
        </p>
        <p>
          Nothing in this section removes our obligations to maintain accurate
          internal wallet records, act in accordance with these Terms, or
          handle funds and transactions as required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    content: (
      <p>
        To the extent permitted by law, you are responsible for losses,
        claims, liabilities, and reasonable costs arising directly from your
        fraud, unlawful conduct, unauthorised use of the Platform, or material
        breach of these Terms. This does not require you to indemnify RivalBet
        for losses caused by our own unlawful conduct, negligence, or breach
        of obligations where such indemnification is prohibited by law.
      </p>
    ),
  },
  {
    id: "complaints",
    title: "Complaints and Dispute Resolution",
    content: (
      <>
        <p>
          If you have a complaint about an account, challenge, wallet
          transaction, fee, or settlement, contact [SUPPORT EMAIL ADDRESS].
          Please provide your account identifier, relevant challenge or
          transaction reference, a description of the issue, and supporting
          information where available.
        </p>
        <p>
          We will review complaints and take reasonable steps to investigate
          and respond. Proposed complaint response timeframe:
          [INSERT SUPPORT RESPONSE AND ESCALATION TIMEFRAMES].
        </p>
        <p>
          Where a dispute cannot be resolved through our internal complaint
          process, either party may pursue remedies available under
          applicable law or through a competent regulatory or dispute
          resolution body.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing Law and Jurisdiction",
    content: (
      <p>
        These Terms are intended to be governed by the laws of the Federal
        Republic of Nigeria, subject to applicable state laws and mandatory
        regulatory requirements. Any court proceedings will be brought before
        a court of competent jurisdiction, subject to applicable law. Nothing
        in this section removes consumer rights or legal protections that
        cannot lawfully be excluded.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    content: (
      <p>
        We may update these Terms to reflect changes in RivalBet, our services,
        legal obligations, or regulatory requirements. Where changes are
        material, we will take reasonable steps to notify users through the
        Platform or another appropriate communication channel. The latest
        version will be published on this page with its updated effective
        date. Continued use after updated Terms take effect constitutes
        acceptance to the extent permitted by law.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Company and Contact Information",
    content: (
      <>
        <p>For questions, complaints, or notices relating to these Terms:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Trading name: RivalBet</li>
          <li>Legal entity: [REGISTERED COMPANY NAME]</li>
          <li>Registration number: [COMPANY REGISTRATION NUMBER]</li>
          <li>Registered address: [REGISTERED BUSINESS ADDRESS]</li>
          <li>Support email: [SUPPORT EMAIL ADDRESS]</li>
          <li>Legal notices: [LEGAL NOTICES EMAIL]</li>
          <li>Website: [OFFICIAL WEBSITE URL]</li>
        </ul>
        <p>
          By using RivalBet, you confirm that you have read and agree to these
          Terms of Use and the RivalBet Privacy Policy.
        </p>
      </>
    ),
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Terms of Use"
      subtitle="The rules governing RivalBet accounts, football challenges, stake matching, wallets, payments, and settlements."
      effectiveDate="[EFFECTIVE DATE]"
      lastUpdated="[LAST UPDATED DATE]"
      sections={sections}
    />
  );
}
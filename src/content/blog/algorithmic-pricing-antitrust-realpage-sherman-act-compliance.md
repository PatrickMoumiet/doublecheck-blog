---
title: "Algorithmic Pricing & Antitrust: RealPage & Sherman Act Guide"
seoTitle: "Algorithmic Pricing & Antitrust Guide | DoubleCheck"
description: "Antitrust guide to algorithmic pricing: DOJ RealPage settlements, Gibson vs. Cornish-Adebiyi circuit split, CA AB 325, and Sherman Act § 1 risks."
pubDate: "2026-12-28"
authorName: "DoubleCheck Legal Team"
faq:
  - question: "Are algorithmic pricing tools automatically illegal under the Sherman Act?"
    answer: "No. Both federal enforcers and courts emphasize that using pricing software or analyzing public market data is lawful. Antitrust liability under Sherman Act Section 1 turns on whether competitors agree to pool nonpublic, competitively sensitive data or delegate independent pricing discretion to a shared algorithm."
  - question: "What are the key guardrails from the DOJ RealPage settlement?"
    answer: "The DOJ consent decrees prohibit using current or forward-looking nonpublic competitor data in runtime pricing recommendations, bar sharing competitively sensitive information (CSI) among rival users, restrict training data to historical aggregated records (typically 12+ months old), and ban mandatory auto-accept features."
  - question: "How do Gibson v. Cendyn and Cornish-Adebiyi v. Caesars split?"
    answer: "The Ninth Circuit in Gibson v. Cendyn affirmed dismissal where competing hotels licensed the same software independently without pooling confidential pricing data. The Third Circuit in Cornish-Adebiyi revived claims where plaintiffs alleged intentional submission of nonpublic data and unusually high adherence against independent self-interest."
  - question: "What did California AB 325 change starting January 1, 2026?"
    answer: "Effective January 1, 2026, California AB 325 amended the Cartwright Act to ban using or distributing common pricing algorithms as part of an agreement to restrain trade and to prohibit coercing users into adopting algorithm-recommended prices, paired with companion SB 763 penalties up to $1 million civil and $6 million criminal corporate fines."
---

![Algorithmic Pricing and Antitrust Risk Grid](/images/algorithmic-pricing-antitrust-realpage-sherman-act-compliance/grid.webp)

Dynamic pricing AI has spread from airlines and e-commerce into multifamily housing, hotels, healthcare staffing, logistics, and B2B SaaS. Yet as shared revenue-management platforms began aggregating competitor data to optimize yields, federal enforcers, state legislatures, and appellate courts launched an unprecedented antitrust crackdown under **Section 1 of the Sherman Act (15 U.S.C. § 1)** and parallel state competition laws.

Three seismic developments define compliance today: the **DOJ's *RealPage* enforcement actions and consent decrees**, a sharp **federal circuit split between the Ninth Circuit (*Gibson v. Cendyn*) and the Third Circuit (*Cornish-Adebiyi v. Caesars*)**, and aggressive new state bans led by **California Assembly Bill 325 (effective January 1, 2026)**. Whether you **build** pricing algorithms or **license** them, the line between lawful profit optimization and felony price-fixing now runs straight through your data pipeline and UX defaults.

---

## 1. The *RealPage* Doctrine & Hub-and-Spoke Conspiracy Theory

In its landmark litigation targeting **RealPage, Inc.** and major property managers, the **U.S. Department of Justice (DOJ)**—joined by a bipartisan coalition of state Attorneys General—alleged that a shared algorithmic pricing platform functioned as the central "hub" of an unlawful **hub-and-spoke conspiracy**.

Rather than meeting in smoke-filled rooms, competing landlords ("spokes") allegedly fed **nonpublic, competitively sensitive data**—including unadvertised lease concessions, real-time occupancy rates, and forward-looking renewal pricing—into RealPage's software, receiving algorithmically coordinated rent recommendations backed by high compliance nudges and auto-accept defaults.

The resulting **DOJ settlement guardrails** now serve as the de facto national compliance benchmark for every revenue-management vendor:
- **Zero Nonpublic Runtime Inputs**: Pricing models may not ingest current or forward-looking nonpublic competitor data to calculate live price recommendations.
- **12-Month Historical Aggregation Floor**: Where historical market datasets are used to train underlying models, data must typically be **anonymized, aggregated, and at least 12 months old**.
- **No CSI Conduits**: Vendors must maintain technical firewalls ensuring no user can view, reverse-engineer, or infer a direct competitor's confidential pricing strategy.
- **Elimination of Coercive Auto-Accept**: Software cannot enforce mandatory auto-accept features, compliance scorecards, or account penalties that override independent human pricing judgment.

Importantly, DOJ Antitrust Division officials have repeatedly cautioned that **criminal Sherman Act liability** remains on the table—carrying felony fines and imprisonment—where competitors knowingly pool confidential data through software to stabilize or raise prices.

---

## 2. The Federal Circuit Split: *Gibson* vs. *Cornish-Adebiyi*

Private treble-damages class actions have produced a pivotal divide among federal courts of appeals over what plaintiffs must plead to survive a Rule 12(b)(6) motion to dismiss:

| Appellate Case | Jurisdiction | Outcome | Decisive Legal Distinction |
| :--- | :--- | :--- | :--- |
| ***Gibson v. Cendyn Group, LLC*** (2025) | Ninth Circuit | **Dismissal affirmed** | Independent, parallel licensing of identical "back-office" software without pooling confidential competitor data or agreeing to follow recommendations does **not** plead a § 1 agreement. |
| ***Cornish-Adebiyi v. Caesars Entertainment*** (2026) | Third Circuit | **Claims revived** | Allegations that rival casino-hotels knowingly contributed current, **nonpublic data** into Rainmaker and accepted recommendations at high rates contrary to unilateral self-interest sufficed to plead conspiracy. |

For multi-state SaaS vendors, this circuit split removes any comfort in relying on one favorable venue. A product architecture surviving dismissal in the Ninth Circuit can still trigger years of expensive treble-damages discovery if customers operate in the Third Circuit—or face direct statutory claims under state antitrust laws.

---

## 3. California AB 325 & The Expanding State Patchwork

State legislatures have moved aggressively beyond Sherman Act pleading hurdles:

- **California AB 325 (Effective January 1, 2026)**: Amending California's primary antitrust law, the **Cartwright Act**, AB 325 explicitly prohibits **using or distributing a "common pricing algorithm"** (software used by two or more competing entities that incorporates competitor data to recommend or set prices) as part of a conspiracy to restrain trade, and bars coercing others to adopt algorithm-recommended prices. Crucially, AB 325 **lowers the pleading threshold** for private plaintiffs in California state court. Paired with companion **SB 763**, statutory exposure climbs up to **$1 million per civil violation** and **$6 million in criminal corporate fines**.
- **New York & Municipal Rental Bans**: New York enacted targeted legislation prohibiting algorithmic coordination of residential lease rates and terms using shared nonpublic data, echoed by local ordinances in major cities restricting algorithmic rent-setting.

---

## 4. 5-Gate Algorithmic Pricing Audit Protocol

Companies deploying or selling AI pricing engines must replace informal engineering habits with verifiable antitrust hygiene:

![5-Gate Algorithmic Pricing Audit](/images/algorithmic-pricing-antitrust-realpage-sherman-act-compliance/steps.webp)

1. **Input Data Purge & Age-Gating**: Audit every feature vector entering training and live inference. Strip real-time, forward-looking, nonpublic competitor pricing, discount bands, and inventory levels. Document that any shared benchmark dataset is strictly public or aggregated and **≥ 12 months lagged**.
2. **Hard Multi-Tenant Architecture**: Enforce cryptographic and logical isolation between customer tenants so Customer A's private transaction logs never weight or influence Customer B's live price recommendation (even indirectly via shared online fine-tuning).
3. **Advisory-Only UX Design**: Eliminate "auto-accept" toggles defaulted on, remove "override justification" pop-ups designed to shame non-adopters, and kill sales dashboards comparing a customer's adherence score against market rivals. Independent discretion must be real, not cosmetic.
4. **Sales Deck & Messaging Hygiene**: Antitrust plaintiffs win Rule 12 motions using marketers' own words. Scrub websites, pitch decks, and Slack channels of phrases like *"stop racing to the bottom,"* *"competitor alignment,"* *"market discipline,"* or *"everyone in your zip code uses it."*
5. **Contractual Representations & Addenda**: Insert explicit vendor antitrust warranties into SaaS MSAs confirming zero cross-competitor nonpublic data pooling and state-specific compliance addenda (CA AB 325, NY rental rules). Cross-check these provisions against our broader [AI vendor contract review checklist](/blog/ai-vendor-contract-checklist/) and ensure defense coverage aligns with your [indemnification clause strategy](/blog/indemnification-clause-explained-small-business/).

---

## 5. Practical Red-Flag Checklist for Pricing SaaS Buyers & Builders

Before executing any dynamic-pricing, yield-optimization, or benchmarking software contract, run these five legal screening tests across product documentation and contract schedules:

- **Shared-Data Diagnostics**: Ask directly in writing: *Does this vendor pool live transaction, occupancy, bid, or discount records across competing customers to update model weights, prompts, or real-time recommendations?* Any answer other than an unqualified contractual "no" triggers immediate antitrust counsel review.
- **Historical Data Lag Verification**: Where third-party market indices or historical benchmarks train baseline models, verify that the data is independently sourced, aggregated across enough participants that individual competitors cannot be reverse-engineered, and lagged by **at least 12 months** in line with *RealPage* consent-decree norms.
- **Governance & Override Audits**: Measure actual customer override rates and verify that account managers never pressure users to "stick with the algorithm" to protect platform performance metrics or peer rankings.
- **Trade-Association & Peer-Group Separation**: Never join vendor-hosted "customer roundtables" or Slack channels where direct competitors compare pricing strategies, promotional calendars, or adoption rates of recommended yields.
- **State-Specific Compliance Addenda**: Maintain jurisdictional feature flags and tailored MSA clauses addressing California **AB 325**, New York rental-algorithm prohibitions, and emerging municipal bans—ensuring one national deployment cannot inadvertently breach strict state-level rules.

---

## 6. Why "Black Box Vendor" Is Never an Antitrust Defense

A common enterprise misconception is that delegating pricing to a third-party SaaS vendor insulates the customer from Section 1 liability. Under both *RealPage* and California AB 325, **both the software distributor (hub) and participating users (spokes) share direct civil and potential criminal exposure**—including mandatory treble damages and joint-and-several liability.

Before renewing any dynamic-pricing SaaS contract or shipping an AI yield-optimization feature, have counsel verify data inputs, tenancy isolation, and contractual warranties. On **[DoubleCheck Legal](https://contactdoublecheck.com/marketplace)**, founders and commercial leaders use AI to surface risky pricing clauses fast—and rely on **licensed attorneys** to audit vendor agreements, marketing language, and antitrust compliance guardrails before regulators come knocking.

---
title: "New York RAISE Act (2027): Frontier AI Compliance Guide"
seoTitle: "New York RAISE Act 2027 Compliance Guide | DoubleCheck"
description: "New York RAISE Act (GBL Art. 44-B) takes effect Jan 1, 2027: DFS DIGIT filings, 72-hour incident alerts, CA SB 53 diffs, and $1M–$3M AG penalties."
pubDate: "2026-12-30"
authorName: "DoubleCheck Legal Team"
faq:
  - question: "When does the New York RAISE Act officially take effect?"
    answer: "Under Chapter 96 of the Laws of 2026 (S.8828), signed March 27, 2026 to amend the original December 2025 enactment (Chapter 699), the New York RAISE Act—codified in General Business Law Article 44-B (§§ 1420–1429)—takes effect on January 1, 2027."
  - question: "How fast must critical safety incidents be reported under the NY RAISE Act?"
    answer: "Covered developers must notify the New York Department of Financial Services' Office of Digital Innovation, Governance, Integrity and Trust (DIGIT) within 72 hours of determining a critical safety incident occurred—or within 24 hours if there is an imminent risk of death or serious physical injury."
  - question: "What are the penalties for violating the New York RAISE Act?"
    answer: "The New York Attorney General may seek civil penalties up to $1,000,000 for a first violation and up to $3,000,000 for each subsequent violation. Separately, DFS DIGIT can levy $1,000/day administrative fines for missed disclosures or uncorrected false statements. There is no private right of action."
  - question: "How does New York's RAISE Act differ from California SB 53 (TFAIA)?"
    answer: "Both use >10^26 FLOP and >$500M revenue thresholds, but NY mandates a 72-hour incident-reporting window (vs. CA's 15 days), establishes DFS DIGIT oversight with pro-rata assessments, carries higher repeat AG fines ($3M vs. $1M), and omits the employee whistleblower provisions found in California SB 53."
---

![New York RAISE Act Compliance Matrix](/images/new-york-raise-act-frontier-ai-compliance-guide-2027/grid.webp)

On **January 1, 2027**, **New York's Responsible AI Safety and Education (RAISE) Act** officially goes live across the Empire State—joining California as the second major U.S. jurisdiction enforcing binding statutory oversight over frontier artificial intelligence models. Codified under **Article 44-B of the New York General Business Law (§§ 1420–1429)**, the law reflects a dramatic legislative rewrite: originally signed by Governor Kathy Hochul on **December 19, 2025 (Chapter 699 of the Laws of 2025)**, the statute was substantially amended via **Senate Bill S.8828 / Chapter 96 of the Laws of 2026** (signed **March 27, 2026**) to harmonize core thresholds with California while imposing **significantly faster incident-reporting clocks** and **financial-regulator-style oversight**.

For AI model labs, hyperscalers, enterprise procurement teams, and counsel managing bi-coastal deployments, assuming *"we already comply with California SB 53 so we are covered in New York"* is a costly mistake. Three structural differences—**NY DFS DIGIT oversight**, a **72-hour incident clock (5× faster than California)**, and **$3 million repeat penalty exposure**—require targeted legal and operational adjustments right now.

---

## 1. Legislative Evolution: How Chapter 96 Rewrote the 2025 Bill

Many outdated online summaries still quote the unamended June 2025 bill—citing $10 million / $30 million fines and standalone strict-liability standards. Those figures are **no longer law**. Chapter 96 of 2026 rebuilt the statute around four pragmatic compromises:

| Provision | Original 2025 Bill (Ch. 699) | Final Amended Law (Ch. 96, Effective Jan. 1, 2027) |
| :--- | :--- | :--- |
| **Statutory Location** | Initial NY GBL enactment | **NY GBL Art. 44-B (§§ 1420–1429)** |
| **Large Developer Trigger** | Compute/cost-focused definitions | **> 10²⁶ operations** + **> $500M** annual gross revenue (incl. affiliates) |
| **First / Subsequent AG Fines** | Up to **$10M / $30M** | Up to **$1,000,000 (first)** / **$3,000,000 (subsequent)** |
| **Primary Oversight Agency** | General Attorney General oversight | **NY DFS DIGIT Office** + NY Attorney General |
| **Employee Whistleblowers** | Contemplated in early debates | **Omitted** from final Chapter 96 text |

That recalibration brought New York's scoping thresholds cleanly into alignment with California, preventing conflicting compute formulas—while giving **New York's Department of Financial Services (DFS)** unprecedented supervisory footing inside frontier AI governance.

---

## 2. NY DFS DIGIT: Why Financial-Regulator Oversight Matters

Unlike California, which routes critical incidents to an emergency-management body (**Cal OES**), New York houses frontier AI supervision inside a specialized DFS unit: the **Office of Digital Innovation, Governance, Integrity and Trust (DIGIT)**.

If your organization has ever dealt with **DFS Part 500 cybersecurity examinations**, you understand the cultural difference immediately. DFS regulators operate as **proactive supervisors**, not purely reactive litigators:
- **Registration & Disclosure Statements**: Covered frontier developers must file required registrations, maintain accurate public links to safety frameworks, and submit updated compliance/transparency reports.
- **Pro-Rata Operational Assessments**: Large frontier developers help fund DIGIT's supervisory budget through statutory pro-rata assessments—introducing direct administrative cost exposure separate from enforcement fines.
- **$1,000/Day Administrative Fines**: Failing to file required disclosure statements—or leaving materially inaccurate statements uncorrected—triggers **$1,000 per day** administrative penalties from DIGIT *on top of* any Attorney General civil enforcement action.

---

## 3. Side-by-Side: New York RAISE Act vs. California SB 53 (TFAIA)

Startups and enterprises operating nationwide must design **one unified "highest common denominator" compliance stack**. Here is exactly where the two coastal laws diverge—read our full breakdown in the [California SB 53 (TFAIA) Frontier AI Transparency & Whistleblower Guide](/blog/california-sb-53-tfaia-frontier-ai-transparency-whistleblower/):

| Dimension | New York RAISE Act (Effective Jan. 1, 2027) | California SB 53 (Effective Jan. 1, 2026) |
| :--- | :--- | :--- |
| **Compute & Revenue Scope** | > 10²⁶ FLOP / > $500M gross revenue (large devs) | > 10²⁶ FLOP / > $500M gross revenue (large devs) |
| **Regulator / Recipient** | **NY DFS DIGIT** + NY Attorney General | **Cal OES** + CA Attorney General |
| **Standard Incident Clock** | **72 hours** from determination | **15 calendar days** from discovery |
| **Imminent Harm Clock** | **24 hours** (risk of death or serious injury) | **24 hours** (risk of death or serious injury) |
| **AG Civil Penalty Cap** | **$1M first / $3M subsequent** | Up to **$1M per violation** |
| **Daily Admin Penalty** | **$1,000/day** (DFS DIGIT filing failures) | No standalone daily DFS assessment |
| **Whistleblower Protections** | **None in Ch. 96** | **Full NDA ban, anonymous channel & fee-shifting** |
| **Private Right of Action** | **No** | **No** *(except separate Labor Code retaliation)* |

**Notice the hidden operational trap:** California gives legal and security teams **15 days** to investigate, verify, and submit a non-imminent critical safety incident report. **New York compresses that window to 72 hours**—including weekends and holidays. A single model-weight security breach or unexpected autonomous capability failure affecting both states therefore runs on **New York's 72-hour clock**, not California's 15-day clock.

---

## 4. Core Mandates: Frameworks, Transparency Reports & Truthfulness

Under **GBL Article 44-B**, large frontier developers must maintain three interlocking compliance pillars before deploying covered models to New York users:

1. **Written Frontier AI Safety Framework**: Document risk thresholds for catastrophic harms (e.g., CBRN assistance, autonomous cyber exploitation, weight-exfiltration defenses), pre-deployment evaluation gates, and governance accountability. Importantly, **do not copy aspirational PR slogans** into this document: publishing controls your engineering team cannot actually execute turns every operational deviation into a misrepresentation claim.
2. **Pre-Deployment Transparency & Model Reports**: Disclose intended uses, evaluation summaries, known limitations, and catastrophic-risk mitigations. Align report wording strictly with verifiable **red-teaming logs**—see our [AI red-teaming and safety evaluation legal framework](/blog/ai-red-teaming-safety-evaluations-legal-liability-enterprise-compliance/).
3. **Critical Incident Escalation**: Stand up an auditable internal clock separating *"preliminary security alert"* from *"determined critical safety incident"* so outside counsel, CISOs, and ML safety leads document good-faith investigative timelines accurately—protecting privilege while meeting both **72-hour** and **24-hour** DFS DIGIT triggers.

---

## 5. Downstream Startups & Enterprise Buyer Contracts

Even if your startup sits far below $500 million in annual revenue and does **not** pre-train >10²⁶-FLOP models, the RAISE Act reshapes B2B enterprise contracting across New York's massive **banking, insurance, and legal markets**:

- **DFS-Regulated Financial Customers**: New York banks and insurers are already incorporating RAISE Act compliance representations into **2027 AI vendor questionnaires**—demanding confirmation that upstream model providers maintain active DIGIT registrations and rapid incident notice pass-throughs.
- **Pass-Through Notice SLAs**: If you wrap a frontier model API inside a fintech or enterprise SaaS tool, negotiate **≤ 48-hour upstream critical-incident notification SLAs** with your foundation-model vendor so your team isn't blindsided if an incident hits New York enterprise customers.
- **No Unilateral Liability Dumping**: Scrutinize vendor MSAs shifting regulatory compliance warranties downstream onto deployers without giving you access to model cards, compute attestations, or evaluation evidence.

For companies coordinating federal and global governance alongside NY/CA, map these controls directly into your **NIST AI RMF** register—see our [NIST AI Risk Management Framework compliance playbook](/blog/nist-ai-risk-management-framework-generative-ai-compliance/)—and compare New York's approach with [Texas TRAIGA (HB 149)](/blog/texas-traiga-hb-149-ai-governance-compliance-guide/).

---

## 6. 5-Gate NY RAISE Act Launch Checklist (Before Jan. 1, 2027)

![5-Gate NY RAISE Act Launch Checklist](/images/new-york-raise-act-frontier-ai-compliance-guide-2027/steps.webp)

1. **Threshold & Affiliate Revenue Audit**: Verify cumulative FLOP logs across pre-training and major post-training runs alongside consolidated affiliate gross revenue to lock in documented coverage status as of January 1, 2027.
2. **DFS DIGIT Registration & Fee Budgeting**: Designate a named regulatory filing officer, verify DIGIT registration and disclosure-URL workflows, and budget for statutory pro-rata oversight assessments.
3. **Unified NY/CA Safety Framework**: Reconcile your public California SB 53 and New York GBL Art. 44-B frameworks into **one single, fact-checked source of truth**—eliminating inconsistent public claims that regulators can weaponize as deceptive misrepresentations.
4. **72-Hour / 24-Hour Incident Tabletop**: Re-architect engineering alert routing around New York's **72-hour standard / 24-hour imminent-harm** clocks. Pre-draft DFS DIGIT notification templates and privilege-preserving escalation protocols before an incident strikes.
5. **Preserve National Whistleblower Hygiene**: Because **Chapter 96 omitted standalone whistleblower provisions**, do **not** strip SB 53 or SEC Rule 21F-17 carve-outs out of New York employment NDAs—national teams with California touchpoints remain fully bound by California Labor Code anti-retaliation rules.

---

## 7. Verify Bi-Coastal AI Frameworks & Vendor Addenda Now

With **January 1, 2027** arriving immediately—and **NY DFS DIGIT** bringing financial-supervisory rigor to frontier AI compliance—contradictory safety frameworks, stale incident SLAs, and missing contract pass-throughs carry seven-figure exposure.

On **[DoubleCheck Legal](https://contactdoublecheck.com/marketplace)**, AI founders and general counsel draft unified NY/CA safety policies, vendor incident-notice addenda, and employment NDA carve-outs with AI—and have **licensed technology attorneys** verify compliance against **GBL Article 44-B** and **California SB 53** before production traffic scales into 2027.

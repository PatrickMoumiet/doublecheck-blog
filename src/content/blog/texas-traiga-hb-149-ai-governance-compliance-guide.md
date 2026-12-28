---
title: "Texas TRAIGA (HB 149): AI Governance Compliance Guide"
seoTitle: "Texas TRAIGA (HB 149) AI Compliance Guide | DoubleCheck"
description: "Texas TRAIGA (HB 149) guide: prohibited AI uses, healthcare disclosures, NIST RMF safe harbors, 60-day AG cure notices, and civil penalty tiers."
pubDate: "2026-12-28"
authorName: "DoubleCheck Legal Team"
faq:
  - question: "When did the Texas Responsible Artificial Intelligence Governance Act (TRAIGA) take effect?"
    answer: "Texas HB 149 (TRAIGA), codified in Texas Business & Commerce Code Chapters 551 through 554, took effect on January 1, 2026. All prohibitions, disclosure mandates, safe harbors, and Texas Attorney General enforcement authorities became operational on that date."
  - question: "Does Texas TRAIGA create a private right of action for consumers?"
    answer: "No. Exclusive enforcement authority under TRAIGA rests with the Texas Attorney General. Before filing a civil action for a curable violation, the Attorney General must deliver written notice providing a 60-day opportunity to cure."
  - question: "What is the NIST AI RMF safe harbor under Texas HB 149?"
    answer: "Entities that substantially comply with recognized governance standards—most notably the NIST Artificial Intelligence Risk Management Framework (AI RMF) or ISO/IEC 42001—and document their risk testing can invoke a statutory affirmative defense against TRAIGA enforcement."
  - question: "How does TRAIGA differ from the EU AI Act or Colorado's framework?"
    answer: "Unlike rigid risk-tier or mandatory annual impact-assessment regimes, TRAIGA uses an intent-based liability model focusing on specific prohibited harms, healthcare and government disclosures, and biometric restrictions rather than pre-market licensing of general commercial AI."
---

![Texas TRAIGA HB 149 Compliance Architecture](/images/texas-traiga-hb-149-ai-governance-compliance-guide/grid.webp)

The **Texas Responsible Artificial Intelligence Governance Act (TRAIGA)**—enacted through **House Bill 149** during the 89th Texas Legislature and codified in **Texas Business & Commerce Code Chapters 551–554**—took effect on **January 1, 2026**. For startups, SaaS vendors, healthcare platforms, and enterprise deployers serving Texas residents, TRAIGA immediately established one of the nation's most consequential state-level AI governance regimes.

While early U.S. regulatory debates focused on European-style "high-risk" classification trees and mandatory annual impact assessments, Texas took a markedly different path. TRAIGA rejects sweeping ex ante licensing burdens for routine commercial software in favor of an **intent-based liability framework**, strict bans on specifically enumerated abusive deployments, targeted disclosure rules for healthcare and government settings, exclusive **Texas Attorney General (AG)** enforcement, and powerful **affirmative defenses** anchored in recognized technical governance frameworks.

Understanding where TRAIGA draws the line between lawful automation and actionable violation is critical for any company building, procuring, or deploying AI products in the United States.

---

## 1. Jurisdictional Scope: Who Must Comply With TRAIGA?

TRAIGA applies broadly to persons and entities that:
- Conduct business in the State of Texas; or
- Produce, develop, or deploy artificial intelligence systems or services that are offered to, marketed to, or used by Texas residents.

Unlike many state privacy statutes tied to annual revenue minimums or consumer record thresholds, TRAIGA's prohibited-use mandates reach **early-stage startups, mid-market SaaS companies, and Fortune 500 enterprises alike**. Because Texas represents a massive domestic market, virtually every national consumer or B2B AI product falls within TRAIGA's territorial nexus unless Texas users are explicitly geo-blocked.

Importantly, TRAIGA differentiates between **developers** (entities creating or substantially modifying AI models or systems) and **deployers** (entities putting AI systems into operational use). That allocation matters during vendor contracting: shifting regulatory risk without clear representations and audit rights leaves downstream deployers exposed if upstream model design induces unlawful outcomes.

---

## 2. Intent-Based Prohibitions Under Chapters 551–554

Rather than penalizing incidental model errors or disparate statistical outcomes without culpability, TRAIGA concentrates liability on **purposeful, knowing, or intentionally harmful uses** of artificial intelligence. Key prohibited categories include:

| Prohibited Domain | Legal Trigger Under TRAIGA | Commercial Product Exposure |
| :--- | :--- | :--- |
| **Behavioral Manipulation** | Developing or deploying AI with the intent to purposefully manipulate human behavior to incite self-harm, physical harm, or criminal activity. | Gamified consumer apps, hyper-persuasive recommendation engines, and engagement-maximizing chat interfaces. |
| **Constitutional Rights Infringement** | Intentionally deploying AI to infringe, diminish, or impair rights guaranteed under the U.S. or Texas Constitutions. | Automated moderation, tenant screening, or civic-access tools designed to suppress protected activity. |
| **Unlawful Discrimination** | Using AI with the specific intent to unlawfully discriminate against protected classes in regulated decisions. | Recruiting rankers, lending workflows, insurance triage, and housing eligibility scoring. |
| **Social Scoring (Government)** | Prohibiting state and local governmental entities from deploying social credit scoring systems to evaluate residents' trustworthiness or behavior. | Civic-tech vendors contracting with Texas municipalities, courts, or agencies. |
| **Biometric & Unlawful Imagery** | Restrictions on unauthorized biometric capture for commercial identification and unlawful sexually explicit or CSAM synthetic imagery. | Computer-vision retail analytics, identity verification APIs, and generative media platforms. |

Because **intent** is proved through circumstantial documentary evidence—not just executive testimony—internal Slack threads, product requirements documents (PRDs), A/B test charters, and optimization objective functions become prime discovery targets in an AG investigation. A growth team optimizing purely for retention without documented safety guardrails risks handing regulators evidence of willful blindness.

---

## 3. Healthcare, Government, and Consumer Disclosures

Even when an AI deployment is fully lawful, TRAIGA imposes **affirmative transparency obligations** in high-trust sectors:

- **Healthcare Providers and Clinical AI**: Patients interacting with covered AI-powered diagnostic, triage, or care-delivery tools must receive clear, conspicuous disclosure prior to or during the interaction indicating that artificial intelligence is involved. Healthcare startups pairing AI triage with telehealth workflows should harmonize TRAIGA notices with HIPAA authorizations and state medical-board supervision rules.
- **Governmental Entities**: Texas agencies and covered public bodies must conspicuously disclose when residents interact with an AI system rather than a human official, particularly in benefits determination, permitting, or constituent services.
- **Regulatory Sandbox Program**: TRAIGA establishes a Texas AI regulatory sandbox allowing approved companies to test innovative systems under structured agency oversight with limited enforcement relief—a strategic option for fintech, legal tech, and clinical AI startups piloting novel workflows.

For founders tracking the multi-state patchwork, Texas operates alongside California's transparency rules and Colorado's updated Automated Decision-Making Technology (ADMT) framework—explore our detailed comparison in the [Colorado AI Act SB 26-189 compliance guide](/blog/colorado-ai-act-sb-189-automated-decisions-employment-compliance/).

---

## 4. Exclusive AG Enforcement, 60-Day Cure Notices & Penalty Tiers

One of TRAIGA's defining structural features is the **absence of a private right of action**. Consumers and competitors cannot file class-action lawsuits directly under TRAIGA. Instead, enforcement belongs exclusively to the **Texas Attorney General**.

Before filing suit for a curable violation, the Attorney General must issue **written notice identifying the alleged deficiency and granting a 60-day cure period**. Organizations that promptly remediate the issue, halt non-compliant conduct, and submit written verification can avoid civil litigation altogether.

Where violations remain uncured—or fall into uncurable categories—statutory civil penalty tiers escalate rapidly:

| Enforcement Tier | Penalty Range | Strategic Trigger |
| :--- | :--- | :--- |
| **Curable Violations** | **$10,000 – $12,000** per violation | Failure to cure disclosure, notice, or procedural defects within the 60-day AG window. |
| **Uncurable Violations** | **$80,000 – $200,000** per violation | Severe intentional prohibitions, willful harm, or statutory breaches incapable of retroactive cure. |
| **Continuing Violations** | **Daily accrual** ($2,000–$40,000/day where applicable) | Persistent refusal to suspend non-compliant systems after AG directive or injunction. |
| **Injunctive & Fee Relief** | Court orders + attorney's fees | Permanent bars on Texas deployment plus state recovery of investigative costs. |

---

## 5. Building the NIST RMF Safe Harbor Defense

TRAIGA rewards organizations that invest in verifiable, pre-deployment governance. Under the statute's affirmative-defense architecture, **substantial compliance with recognized AI risk management frameworks**—explicitly anchored by the **NIST AI Risk Management Framework (AI RMF 1.0 & GenAI Profile)** or comparable standards such as **ISO/IEC 42001**—shields companies from civil liability for inadvertent or third-party-induced failures.

To make that safe harbor hold up under AG scrutiny, governance cannot live in an unsigned slide deck. You need dated, immutable evidence tying internal controls to NIST's four core functions: **Govern, Map, Measure, and Manage** (see our technical breakdown of the [NIST AI Risk Management Framework compliance playbook](/blog/nist-ai-risk-management-framework-generative-ai-compliance/)).

![5-Gate TRAIGA Compliance Workflow](/images/texas-traiga-hb-149-ai-governance-compliance-guide/steps.webp)

### 5-Gate Operational Playbook for Texas Deployers
1. **Scope & Role Classification**: Inventory every proprietary model, fine-tune, and third-party API exposed to Texas users. Flag healthcare, biometric, employment, and public-sector touchpoints immediately.
2. **Prohibited-Use & Intent Screening**: Require written sign-off memos documenting the legitimate business purpose of every model objective function, expressly ruling out manipulative nudges, unlawful scoring, or rights-impairing automation.
3. **Conspicuous Disclosure Deployment**: Insert pre-interaction AI notices directly into user interfaces, intake forms, and patient portals—never bury them solely in a footer hyperlink or privacy policy addendum.
4. **NIST RMF / ISO 42001 Audit File**: Maintain quarterly red-teaming logs, bias evaluation outputs, data lineage manifests, and incident-escalation records demonstrating active, good-faith governance.
5. **60-Day Cure War-Room Readiness**: Designate a named legal owner, engineering kill-switch, and documentation template so any Texas AG written inquiry triggers immediate investigation, root-cause remediation, and evidentiary proof inside the 60-day clock.

---

## 6. Vendor Contracting & Attorney Verification

TRAIGA puts sharp pressure on SaaS and API procurement contracts. If you deploy an enterprise AI vendor's model to Texas customers, demand three core clauses during negotiation:
- **No Prohibited-Use Design Warranty**: Vendor represents that base models and post-training guardrails are not designed for behaviors prohibited under Tex. Bus. & Com. Code Chs. 551–554.
- **Safety Artifact Sharing**: Vendor agrees to provide model cards, NIST RMF alignment summaries, and red-team reports reasonably needed to preserve your statutory safe harbor.
- **Cooperation During 60-Day Cure Windows**: Mandatory 5-business-day SLA requiring the vendor to supply technical logs, patch prompts, or suspend affected endpoints if you receive a Texas AG notice.

AI can rapidly draft internal governance policies, consumer disclosures, and vendor addenda—but proving statutory compliance and preserving affirmative defenses requires **licensed attorney verification**. On **[DoubleCheck Legal](https://contactdoublecheck.com/marketplace)**, startup founders and enterprise teams draft governance frameworks with AI and have experienced technology attorneys verify every clause, notice, and safe-harbor representation before shipping to Texas users.

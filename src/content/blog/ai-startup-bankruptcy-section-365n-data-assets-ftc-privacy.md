---
title: "AI Startup Bankruptcy: § 365(n), Data Sales & FTC Privacy"
seoTitle: "AI Startup Bankruptcy: § 365(n) & Data | DoubleCheck"
description: "Restructuring guide for AI startups: Bankruptcy Code § 365(n) IP licenses, § 363(b)(1) Privacy Ombudsmen, FTC § 5 promises, and model weight escrow."
pubDate: "2026-12-28"
authorName: "DoubleCheck Legal Team"
faq:
  - question: "Can a bankrupt AI startup freely sell customer data and training logs to the highest bidder?"
    answer: "No. Under Bankruptcy Code § 363(b)(1), if the debtor's privacy policy prohibits transferring personally identifiable information (PII) to unaffiliated third parties, the sale must conform to the policy or pass court review after appointment of a Consumer Privacy Ombudsman under § 332. FTC Section 5 privacy obligations also survive bankruptcy."
  - question: "Does Bankruptcy Code § 365(n) protect enterprise AI model and SaaS licenses?"
    answer: "Partially. Section 365(n) lets licensees retain rights to 'intellectual property' as defined in § 101(35A)—patents, copyrights, and trade secrets (which can cover model weights)—when a debtor rejects an executory license. However, it excludes trademarks and generally does not compel ongoing SaaS API hosting, raw data feeds, or maintenance."
  - question: "Why do non-exclusive foundation model licenses stall distressed AI buyouts?"
    answer: "Under Bankruptcy Code § 365(c)(1) and federal IP common law, non-exclusive patent and copyright licenses are often non-assignable without the licensor's affirmative consent—meaning an acquirer buying distressed AI assets may lose critical upstream model or training-data licenses at closing."
  - question: "How can enterprise buyers bankruptcy-proof critical AI vendor contracts?"
    answer: "Explicitly designate core model weights, adapters, and source artifacts as § 101(35A) intellectual property subject to § 365(n), pair the contract with automated weight/code escrow triggered by insolvency, and verify accurate M&A/reorganization carve-outs inside privacy disclosures."
---

![AI Bankruptcy Data and License Risks](/images/ai-startup-bankruptcy-section-365n-data-assets-ftc-privacy/grid.webp)

Capital-intensive AI startups face brutal unit economics: soaring GPU burn rates, compressed foundation-model margins, and shrinking Series B/C windows. When a venture-backed AI company, vertical SaaS vendor, or data broker enters **Chapter 11 restructuring**, **Chapter 7 liquidation**, or an **Assignment for the Benefit of Creditors (ABC)**, creditors and acquirers often assume the crown jewels—**datasets, user prompts, fine-tuned weights, and IP licenses**—can simply be auctioned to the highest bidder.

Bankruptcy law tells a far harsher story. Distressed AI transactions sit directly inside a three-way collision between **Bankruptcy Code §§ 363, 332, and 365(n)**, surviving **FTC Section 5 privacy enforcement**, and federal **anti-assignment rules** that can strip core licenses out of an asset sale overnight.

---

## 1. Section 363(b)(1) & The Consumer Privacy Ombudsman

In a typical distressed sale under **11 U.S.C. § 363**, debtors liquidate assets "free and clear" of liens and claims. **Personally identifiable information (PII) is different.**

Under **Bankruptcy Code § 363(b)(1)**, if the debtor maintained a privacy policy on the petition date barring the transfer of consumer PII to unaffiliated third parties, the debtor **cannot sell or lease that data** unless:
1. The sale is strictly consistent with the existing privacy policy; **or**
2. After appointing a **Consumer Privacy Ombudsman** under **11 U.S.C. § 332**, the bankruptcy court approves the sale upon finding it does not violate applicable non-bankruptcy law (including state privacy statutes such as CCPA/CPRA or biometric laws like BIPA).

Ombudsmen actively evaluate whether buyers plan to **re-purpose sensitive user inputs, health profiles, or interaction logs as secondary AI training data**. High-profile tech and health-data insolvencies (including intense regulatory scrutiny around genomic and biometric databases like *23andMe*) underscore that state Attorneys General and privacy advocates routinely object to secondary AI ingestion—forcing steep auction discounts, mandatory deletion windows, or affirmative opt-in consent gates.

---

## 2. Surviving FTC Section 5 Privacy Promises

A pervasive myth among distressed-asset investors is that bankruptcy discharges prior privacy commitments. **It does not.**

Under **Section 5 of the FTC Act (15 U.S.C. § 45)**, the **Federal Trade Commission** treats broken privacy promises—such as *"we never sell your prompts or train third-party models on your files"*—as ongoing **deceptive or unfair trade practices**. In bankruptcy auctions, the FTC routinely files letters or enters stipulations forcing winning bidders to:
- Serve as a **qualified successor** operating strictly in the same line of business and honoring the debtor's original privacy commitments;
- Refrain from pooling acquired datasets into external general-purpose AI foundation models without **express affirmative consumer consent**; or
- Destroy non-conforming raw records and provide verifiable deletion certifications.

Notice the cascading impact on **model weights**: if tainted PII or unconsented customer uploads were baked directly into fine-tuned neural weights, an acquirer risks buying **contaminated weights** incapable of lawful commercial deployment without costly retraining or algorithmic disgorgement.

---

## 3. Section 365(n): Where IP License Protection Stops

Enterprise customers licensing proprietary AI models, LoRA adapters, or embedded software rely on **Bankruptcy Code § 365(n)** if the vendor enters bankruptcy and attempts to *reject* the executory license agreement to stop supporting it or resell exclusivity elsewhere.

| Asset / Right Category | Protected by § 365(n)? | Critical Limitation |
| :--- | :---: | :--- |
| **Copyrighted Code & Model Weights (if expressive)** | **Yes** | Licensee must continue paying royalties and waives affirmative performance/support claims. |
| **Trade-Secret Weights & Hyperparameters** | **Yes** | Expressly qualifies under § 101(35A) IP definition—if delivered or placed in escrow. |
| **Patented Algorithms** | **Yes** | Covers embodiments existing prior to petition date (not future R&D roadmap updates). |
| **Trademarks & Brand Rights** | **No** *(separate rule)* | Excluded from § 365(n) text (governed instead by *Mission Product Holdings v. Tempnology*). |
| **Live SaaS API Hosting & Cloud Compute** | **No** | § 365(n) cannot force a bankrupt debtor to keep paying cloud GPU bills to serve live API calls. |
| **Raw Uncopyrightable Training Data Feeds** | **Ambiguous / High Risk** | Pure facts/raw logs often fall outside § 101(35A) unless structured as protectable compilations or trade secrets. |

Equally dangerous is the **§ 365(c)(1) anti-assignment trap**: in many federal circuits (applying the "hypothetical test"), a debtor **cannot assume or assign** a non-exclusive copyright, patent, or foundation-model license to an acquirer without the **upstream licensor's affirmative consent**—handing upstream labs enormous hold-up leverage during a Chapter 11 sale or M&A rescue.

---

## 4. Bankruptcy-Proofing AI Contracts Before Distress Hits

![Bankruptcy-Proofing AI Agreements](/images/ai-startup-bankruptcy-section-365n-data-assets-ftc-privacy/steps.webp)

Whether you are an enterprise buyer hedging vendor shutdown risk, a VC protecting collateral, or a founder designing clean exit readiness, build five safeguards into agreements **before** cash runway drops:

1. **Explicit § 365(n) Designation Language**: State unambiguously in the MSA that all licensed model weights, fine-tuned adapters, prompts, evaluation harnesses, and embedded inference software constitute **"intellectual property" under 11 U.S.C. § 101(35A)** governed by § 365(n), granting licensees immediate access to embodiments upon rejection.
2. **Automated Model-Weight & Source Escrow**: Because § 365(n) only delivers what you can physically possess, pair mission-critical vendor contracts with automated third-party escrow holding containerized weights, inference code, and schemas—review our full playbook on [software IP escrow agreements and release triggers](/blog/software-ip-escrow-agreements-source-code-release-triggers/).
3. **Accurate Privacy Policy M&A Carve-Outs**: Audit public privacy policies and **Data Processing Agreements (DPAs)** early to ensure lawful, transparent disclosures permitting data transfer in a merger, financing, or bankruptcy reorganization (subject to equivalent privacy protections). See our [AI vendor DPA drafting guide](/blog/data-processing-agreement-dpa-ai-vendors-small-business/).
4. **Data-Lineage Partitioning**: Tag every training dataset and fine-tuning corpus by customer consent scope and legal basis. Keeping PII-encumbered logs segregated from licensed commercial corpora preserves clean-weight valuation during both solvent exits and distressed auctions.
5. **Change-of-Control & Assignment Matrix**: Track every non-exclusive upstream LLM, API, and publisher license requiring prior written consent upon change of control or assignment—a mandatory diligence schedule covered in our [AI M&A due diligence guide](/blog/ai-m-and-a-due-diligence-representations-warranties-indemnification/).

---

## 5. Distressed Buyer & Lender Due Diligence Checklist

Private-equity buyers, strategic acquirers, and venture-debt lenders bidding on insolvent AI assets should verify five diligence items **before submitting a stalking-horse bid**:

- **Privacy Policy History (Not Just Current Version)**: FTC Section 5 and state AGs scrutinize **historical** privacy promises made when user records were originally collected—not merely an updated policy pushed days before a bankruptcy filing. Audit Wayback-style version histories across every dataset cohort.
- **Consent & Opt-Out Portability**: Confirm whether acquired datasets carry active CCPA/CPRA, GDPR Article 17, or biometric deletion requests that must survive transfer and be honored inside the buyer's production systems.
- **GPU Debt, Liens & Cloud Hosting Arrears**: Verify whether unpaid cloud providers hold technical leverage (cutting off live inference clusters or withholding stored weight snapshots pending administrative cure payments under § 365(b)).
- **Clean-Room Weight Provenance**: Request training manifests showing whether fine-tuned checkpoints blend licensable proprietary data with restricted third-party APIs or copyrighted shadow libraries—separating salable IP from tainted liability.
- **Key Engineer Retention & Trade Secrets**: Because undocumented training pipelines lose rapid value without the engineers who built them, pair asset-purchase agreements with clear IP assignment confirmations and non-solicitation/transition-services schedules approved by the bankruptcy court.

---

## 6. Protect Asset Value—Before You Need Chapter 11 Counsel

In both distressed buyouts and enterprise vendor failures, a missing 4-line § 365(n) clause or sloppy privacy-policy promise can evaporate millions of dollars in recoverable value.

On **[DoubleCheck Legal](https://contactdoublecheck.com/marketplace)**, startup founders, buyers, and lenders draft AI licensing, escrow, and privacy terms rapidly with AI—and rely on **licensed commercial and IP attorneys** to verify insolvency survivability before signatures dry.

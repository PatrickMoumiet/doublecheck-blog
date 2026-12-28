---
title: "TAKE IT DOWN Act: 48-Hour Deepfake Takedown & FTC Guide"
seoTitle: "TAKE IT DOWN Act 48-Hour Takedown Guide | DoubleCheck"
description: "TAKE IT DOWN Act compliance guide for platforms: criminal deepfake bans, 48-hour NCII takedown SLAs, hash purging, and active FTC enforcement."
pubDate: "2026-12-28"
authorName: "DoubleCheck Legal Team"
faq:
  - question: "When did the TAKE IT DOWN Act 48-hour platform deadline take effect?"
    answer: "Enacted on May 19, 2025, the TAKE IT DOWN Act made criminal NCII and deepfake prohibitions effective immediately, while giving covered online platforms one year to comply. The 48-hour notice-and-removal mandate and active FTC enforcement began on May 19, 2026."
  - question: "Does the TAKE IT DOWN Act apply to AI-generated deepfakes as well as real photos?"
    answer: "Yes. The statute explicitly covers both authentic non-consensual intimate visual depictions and AI-generated 'digital forgeries' or deepfakes depicting identifiable adults or minors."
  - question: "What happens if a covered platform misses the 48-hour removal requirement?"
    answer: "The Federal Trade Commission (FTC) enforces Section 3 notice-and-removal mandates as unfair or deceptive acts or practices, exposing non-compliant platforms to active investigations, injunctive orders, and significant civil penalties. Victims can report failures directly at TakeItDown.ftc.gov."
  - question: "Must platforms remove copies of reported deepfakes too?"
    answer: "Yes. Under Section 3, upon receiving a valid removal request, covered platforms must remove both the specific reported intimate visual depiction and any known identical copies (typically tracked using perceptual hashing or deduplication tools) within 48 hours."
---

![TAKE IT DOWN Act Compliance Framework](/images/take-it-down-act-deepfake-48-hour-takedown-ftc-compliance/grid.webp)

Signed into federal law on **May 19, 2025**, the **Tools to Address Known Exploitation by Immobilizing Technological Deepfakes on Websites and Networks Act**—universally known as the **TAKE IT DOWN Act**—fundamentally reshaped U.S. platform liability for synthetic media and non-consensual intimate imagery (NCII).

While criminal felony provisions targeting individuals who publish or threaten to publish deepfakes took effect immediately in May 2025, Congress granted online platforms a **one-year operational runway** to build removal infrastructure. That grace period **expired on May 19, 2026**. Today, covered websites, social networks, AI media apps, and hosting platforms operate under a binding **48-hour federal notice-and-removal mandate**, backed by **active Federal Trade Commission (FTC) enforcement** and dedicated victim reporting portals at **TakeItDown.ftc.gov**.

Crucially, startups that assumed **Section 230 of the Communications Decency Act** shielded them from content-moderation mandates are learning otherwise: failing to honor the TAKE IT DOWN Act creates **direct federal regulatory exposure** independent of Section 230 defenses.

---

## 1. Two-Track Federal Architecture: Criminal Ban + Platform Mandate

The TAKE IT DOWN Act operates along two distinct enforcement tracks:

| Track | Legal Target | Effective Date | Core Obligation / Penalty |
| :--- | :--- | :--- | :--- |
| **Track 1: Criminal Liability** | Individuals publishing or threatening to publish NCII or AI digital forgeries of adults or minors. | **May 19, 2025** | Federal felony offense (imprisonment, fines, and mandatory restitution) covering both real captures and realistic AI-generated deepfakes. |
| **Track 2: Section 3 Platform Duty** | Covered online platforms hosting user-generated or public/semi-public visual media. | **May 19, 2026** | Conspicuous victim notice-and-removal portal, **48-hour deletion SLA**, and removal of known identical copies—enforced by the **FTC**. |

Notice how broadly **"digital forgery"** reaches: any realistic visual depiction created or altered using AI, machine learning, or digital editing that is indistinguishable to a reasonable observer from an authentic depiction of an identifiable person. Disclaimers like *"parody"* or *"AI-generated"* do **not** rescue non-consensual intimate deepfakes from mandatory removal.

---

## 2. Which Platforms Are Covered—and Where Startups Get Caught

Under Section 3, a **"covered platform"** generally encompasses websites, mobile apps, and online services that provide a forum for user-generated content or primarily showcase public/semi-public user-uploaded images or videos. That sweeps in far more than legacy social media giants:
- AI image, avatar, and video-generation apps with community galleries or shareable links;
- Creator platforms, subscription communities, and fan marketplaces;
- Discussion forums, anonymous imageboards, and file-sharing services;
- Dating apps and consumer messaging tools featuring public profile or broadcast feeds.

Narrow statutory exclusions exist for certain backend infrastructure services (such as pure internet service providers, broadband conduits, email-only services, and enterprise cloud storage without public sharing features)—but **do not assume an exclusion applies** if users can generate publicly accessible URLs or share media across channels. Document your formal coverage determination with counsel in your annual Trust & Safety file.

---

## 3. Anatomy of the 48-Hour Notice-and-Removal Mandate

Missing the **48-hour statutory clock** is not merely a customer-support slip—it is a federal compliance failure. Compliant Section 3 systems must satisfy four precise requirements:

1. **Clear & Conspicuous Notice Process**: Publish an easily discoverable, plain-language reporting workflow linked directly from your homepage footer, Trust & Safety hub, and mobile app settings. Users must **not** be forced to create an account or pay a fee to submit a takedown demand.
2. **Required Victim Intake Elements**: Design the intake form to collect sufficient identifying details: (a) a physical or electronic signature, (b) identification and location/URL of the offending depiction, (c) a brief statement confirming the depiction is an intimate image or digital forgery shared without consent, and (d) accurate contact information for confirmation notices.
3. **48-Hour Removal + Duplicate Purging**: Upon receiving a valid request, the platform must **permanently remove the reported item within 48 hours**—and make reasonable efforts to **identify and remove known identical copies** across the service (typically via cryptographic MD5/SHA-256 hashes paired with perceptual hashing like PhotoDNA or PDQ to catch re-compressed or resized re-uploads).
4. **Good-Faith Safe Harbor**: The Act grants platforms protection from civil claims arising from good-faith removal of reported content—significantly lowering wrongful-takedown litigation friction compared to contested defamation demands.

Platforms comparing federal NCII takedown obligations against copyright counter-notices should keep workflows separate: **DMCA Section 512** follows different counter-notification and "expeditious" timing standards—see our [DMCA takedown notice compliance guide](/blog/dmca-takedown-notice-how-to-send-and-respond-small-business/).

---

## 4. Active FTC Enforcement Since May 19, 2026

Unlike statutes awaiting years of agency rulemaking, Section 3 expressly empowers the **FTC** to treat violations as **unfair or deceptive acts or practices** under the FTC Act—enabling immediate enforcement using:
- **Civil Investigative Demands (CIDs)** auditing timestamped takedown logs and intake-page accessibility;
- **Civil monetary penalties** and federal injunctive decrees for systemic failures, ignored requests, or deceptive *"we remove deepfakes instantly"* marketing claims;
- **Public Victim Escalation**: Through **TakeItDown.ftc.gov**, victims can file complaints directly flagging unresponsive platforms, creating a real-time enforcement target queue for agency investigators.

For AI generation apps serving California residents, combine TAKE IT DOWN Act controls with provenance watermarking mandates covered in our [California SB 942 AI Transparency Act guide](/blog/california-sb-942-ai-transparency-act-watermarking-compliance/).

---

## 5. TAKE IT DOWN Act Platform Implementation Playbook

![TAKE IT DOWN Act Platform Playbook](/images/take-it-down-act-deepfake-48-hour-takedown-ftc-compliance/steps.webp)

1. **Formal Coverage & Risk Audit**: Map every user-upload, AI-render, cache, CDN, and shareable-link endpoint to determine covered-platform status and identify blind spots where media persists after primary database deletion.
2. **Low-Friction Intake Portal**: Launch a standalone, unauthenticated NCII/deepfake removal form readable on mobile devices, returning an automatic ticket ID and timestamped confirmation email immediately upon submission.
3. **24/7 Escalation SLA Engine**: Route TAKE IT DOWN tickets directly into a dedicated high-priority queue (separate from general spam/abuse tickets) with automated alerts firing at **12h, 24h, and 36h** before the hard **48-hour statutory cutoff**.
4. **Cross-CDN Hash & Backup Sweeps**: Integrate perceptual hashing so flagged deepfakes trigger automated purges across object storage, CDN edge nodes, thumbnail generators, and re-upload filters—blocking malicious actors from resubmitting identical files.
5. **Immutable FTC-Ready Audit Trail**: Log exact UTC timestamps for receipt, validation review, removal execution, duplicate-hash match count, and victim confirmation notice. Retain encrypted logs securely (without retaining the unlawful intimate imagery itself!) to prove systematic compliance if the FTC inquiries.

---

## 6. Handling Repeat Re-Uploads, False Notices & Law Enforcement

Operational teams enforcing the TAKE IT DOWN Act quickly encounter three high-friction edge cases where ad hoc decisions invite legal liability:

- **Adversarial Mutations & Re-Uploads**: Bad actors frequently crop, mirror, adjust brightness, or apply minor filters to evade exact SHA-256 hash matches. Combining exact hashes with **perceptual hashing (PhotoDNA / PDQ)** ensures known copies and near-identical compressed variants are neutralized automatically across CDNs and user upload gates.
- **Bad-Faith or Defective Notices**: Build structured verification checks so requests missing mandatory elements receive an **immediate automated clarification email** rather than silent closure—preserving compassionate victim support while deterring abusive takedown campaigns against lawful content.
- **Evidence Preservation vs. Illegal Content Retention**: When a minor or non-consensual digital forgery involves suspected felony conduct, coordinate strictly with counsel and applicable **NCMEC CyberTipline** reporting laws before destroying forensic metadata, while ensuring unauthorized imagery is immediately removed from public serving endpoints and live user caches.

---

## 7. Align Terms of Service & Vendor SLAs With Federal Law

One overlooked pitfall for consumer AI startups is **storage and CDN latency**: if an upstream image-host vendor takes 72 hours to flush cached copies after your app deletes a file, *your platform* still risks missing the 48-hour clock. Update Terms of Service, Acceptable Use Policies, and upstream infrastructure SLAs to authorize rapid NCII deletion and immediate hash blocking.

On **[DoubleCheck Legal](https://contactdoublecheck.com/marketplace)**, startup founders draft Terms of Service, Trust & Safety policies, and victim intake disclosures with AI—and have **licensed technology attorneys** verify Section 3 TAKE IT DOWN Act compliance before an FTC inquiry puts your platform in the crosshairs.

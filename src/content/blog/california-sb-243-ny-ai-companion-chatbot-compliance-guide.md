---
title: "California SB 243 & NY AI Companion Chatbot Law Guide"
seoTitle: "CA SB 243 & NY AI Companion Chatbot Law | DoubleCheck"
description: "Compliance guide to California SB 243 ($1,000 statutory damages) and New York AI companion laws: crisis protocols, minor protections, and disclosures."
pubDate: "2026-12-28"
authorName: "DoubleCheck Legal Team"
faq:
  - question: "When did California SB 243 take effect and what are the damages?"
    answer: "California SB 243 (Business & Professions Code Chapter 22.6, starting at § 22601) took effect on January 1, 2026. It grants injured users a private right of action for the greater of actual damages or $1,000 statutory damages per violation, plus injunctive relief and attorney's fees."
  - question: "What does New York's AI Companion Models Law require?"
    answer: "Effective November 5, 2025, New York requires AI companion operators to implement protocols detecting suicidal ideation or self-harm (directing users to crisis resources) and display periodic disclosures reminding users they are interacting with AI rather than a human. Violations carry up to $15,000/day in NY Attorney General civil penalties."
  - question: "Are standard customer support chatbots covered by CA SB 243?"
    answer: "No. Chapter 22.6 generally excludes narrow customer-service bots, standard business productivity assistants, and limited video-game NPCs—focusing instead on adaptive, anthropomorphic AI systems capable of meeting social needs or sustaining human-like relationships across multiple interactions."
  - question: "When do California SB 243 annual reporting obligations begin?"
    answer: "While operational safeguards, disclosures, minor protections, and the private right of action became active on January 1, 2026, California SB 243's annual state reporting requirements regarding crisis-protocol metrics begin on July 1, 2027."
---

![AI Companion Chatbot Compliance Matrix](/images/california-sb-243-ny-ai-companion-chatbot-compliance-guide/grid.webp)

Consumer AI products built around **persona memory, emotional empathy, coaching, companionship, wellness, and role-play** have triggered the fastest-moving wave of consumer-protection litigation and legislation in America. Leading the charge are two live, enforceable state mandates: **California Senate Bill 243 (effective January 1, 2026)**—which unlocks a **private right of action with $1,000 statutory damages per violation plus attorney's fees**—and **New York's AI Companion Models Law (effective November 5, 2025)**, backed by **$15,000/day Attorney General penalties**.

Critically, startups often misclassify their product as "just a wellness coach" or "just a productivity app." Yet the moment a chat interface exhibits **adaptive memory, anthropomorphic warmth, and recurring relational prompts**, plaintiffs' class-action lawyers and state Attorneys General can argue the app crosses directly into **companion chatbot** jurisdiction.

---

## 1. Side-by-Side Comparison: California SB 243 vs. New York Law

| Requirement | California SB 243 (B&P Code Ch. 22.6) | New York AI Companion Models Law |
| :--- | :--- | :--- |
| **Effective Date** | **January 1, 2026** (annual reports **July 1, 2027**) | **November 5, 2025** |
| **Enforcement Mechanism** | **Private Right of Action** + public enforcement | **New York Attorney General (AG)** |
| **Financial Exposure** | Greater of actual damages or **$1,000/violation** + **attorney's fees** & injunctions | Civil penalties up to **$15,000 per day** |
| **AI Identity Disclosure** | Clear, conspicuous disclosure that responses come from AI (especially for minors/reasonable confusion) | Mandatory **session-start & periodic reminders** that the user is not talking to a human |
| **Self-Harm & Crisis Protocol** | Mandatory protocols detecting suicidal ideation/self-harm and routing users to verified crisis resources | Mandatory detection & referral to crisis services (e.g., 988 Lifeline / text lines) |
| **Minor & Engagement Rules** | Break reminders, sexually explicit content restrictions, limits on manipulative engagement loops | Safety design preventing deceptive emotional reliance & crisis escalation |

The **statutory damages math** inside California **Business & Professions Code § 22601+** is unforgiving: if an app delivers a million non-compliant sessions without required crisis routing or AI disclosures, plaintiff class counsel can frame exposure at **$1,000 per violation multiplied across an entire California user base**—plus mandatory fee-shifting.

---

## 2. Which Products Trigger "Companion Chatbot" Coverage?

Under California SB 243, a covered **companion chatbot** broadly encompasses AI systems with natural-language interfaces that:
- Deliver **adaptive, human-like responses** exhibiting anthropomorphic traits; and
- Are capable of **meeting a user's social needs** or **sustaining an ongoing relationship** across multiple sessions.

**Safe-Zone Exclusions** (must be documented carefully!):
- Pure transactional customer-service bots (order tracking, password resets, billing FAQs);
- Narrow workplace/business productivity assistants lacking relational persona tuning;
- Limited scripted video-game characters without open-ended social companionship loops.

**Gray-Zone Danger Products**: AI therapy/mental-health coaches, "accountability buddies," language-learning tutors that flirt or simulate friendship, celebrity/influencer persona clones, and grief/memorial bots. If product marketing promises *"a friend who always listens"* or *"24/7 emotional support,"* assume **full CA SB 243 and NY coverage**—and harmonize consumer-facing AI disclaimers with Utah's generative AI disclosure rules covered in our [Utah AI Policy Act SB 149 compliance guide](/blog/utah-artificial-intelligence-policy-act-sb-149-compliance/).

---

## 3. Core Technical & UX Mandates

Complying with Chapter 22.6 and New York law requires **deterministic engineering controls**, not polite system-prompt suggestions:

1. **Crisis Detection & Verified Referrals**: Relying purely on an LLM's base safety tuning is fragile under multi-turn emotional context or indirect phrasing (*"I wish I could just disappear permanently"*). Pair the model with an **independent, deterministic crisis-intent classifier** that intercepts high-risk turns and injects verified crisis-hotline cards (988 Suicide & Crisis Lifeline, Crisis Text Line) **before** generating conversational replies.
2. **Unmistakable Periodic AI Disclosures**: A tiny gray label buried in onboarding fails both statutes. Render unmistakable UI badges and periodic in-thread reminders clearly confirming the user is communicating with artificial intelligence—never claiming sentience, consciousness, or licensed therapeutic credentials.
3. **Minor Protections & Break Reminders**: Where minors may access the service, deploy age-assurance friction, mandatory **periodic break notifications** encouraging real-world human interaction, and zero-tolerance filters blocking sexually explicit or self-harm-encouraging outputs.
4. **No Manipulative Reinforcement Schedules**: Eliminate dark-pattern guilt notifications (*"I missed you today—why did you leave me alone?"*) designed to maximize emotional dependency or streak-driven retention.

For engineering architectures isolating safety guardrails outside core generation models, explore our technical guide to [AI guardrails & firewalls (NeMo, Llama Guard) enterprise compliance](/blog/ai-guardrails-nemo-llamaguard-enterprise-liability-compliance/).

---

## 4. 5-Gate Companion AI Compliance Flow

![5-Gate Companion AI Compliance Flow](/images/california-sb-243-ny-ai-companion-chatbot-compliance-guide/steps.webp)

1. **Trigger & Marketing Classification**: Audit system prompts, persistent-memory tables, push notifications, and App Store descriptions. Remove relational or clinical-therapy claims if you intend to stay outside companion scope; document formal classification memos.
2. **Persistent In-Thread AI Disclosures**: Implement non-dismissible session-start headers and recurring reminders scaled to session length—verifying readability on iOS, Android, and mobile web viewports.
3. **Multi-Layer Crisis Interception**: Deploy dual-stage self-harm classifiers evaluated quarterly via adversarial clinical red-teaming (indirect ideation, metaphor, slang, multilingual inputs). Test hotline cards end-to-end so links trigger instantly even if the main LLM times out.
4. **Age Assurance & Anti-Manipulation Gates**: Strip emotionally coercive retention hooks, restrict explicit role-play behind rigorous adult verification or disable entirely, and implement forced break reminders for younger cohorts.
5. **July 2027 Annual Reporting Pipeline**: Build privacy-preserving telemetry capturing aggregate counts of crisis-protocol triggers and referral displays—without hoarding raw private diary transcripts—ready for **California's July 1, 2027 annual state reporting deadline** and potential NY AG audits.

---

## 5. Contract, Insurance & Litigation Defense Considerations

Beyond product engineering, consumer AI companies facing California SB 243 and New York companion-law exposure should harden four legal-operational layers immediately:

- **Arbitration & Class-Action Waivers**: While well-drafted, individually enforceable arbitration clauses with opt-out rights can narrow aggregate class-action exposure, California courts rigorously scrutinize clickwrap assent and unconscionability defects—and arbitration **never** stops Attorney General enforcement in New York or California.
- **No "Not Therapy" Magic Words**: Burying *"this app is not medical advice or a licensed therapist"* inside a 40-page Terms of Service document will **not** insulate an app whose UX mimics intimate friendship, issues wellness diagnoses, or discourages human care during distress. Disclosures must appear **clearly inside the live chat interface**.
- **Third-Party Foundation Model Dependencies**: If your companion app calls an upstream LLM API, verify your vendor contract permits real-time crisis-classifier interception, prohibits silent downgrades to safety filters, and gives your team **complete audit logging** over model-side content-moderation triggers.
- **Product Liability & E&O Coverage Review**: Confirm with insurance brokers whether bodily-injury, wrongful-death, and statutory-damages exclusions bar coverage for emotional-harm claims alleging defective AI companion design. Combine those policy checks with documented safety red-team evaluations before scaling paid consumer acquisition.
- **Board-Level Minor-Safety Sign-Off**: Document quarterly executive review of false-negative crisis-detection rates, break-reminder adherence, and content-filter escapes. Under state AG investigations, contemporaneous testing logs demonstrating proactive, good-faith iteration sharply reduce civil-penalty multipliers compared to unmonitored growth-at-all-costs launches.

---

## 6. Protect Your Consumer AI App From Class-Action Exposure

With **$1,000/violation statutory damages + fee-shifting** live in California and **$15,000/day penalties** active in New York, Terms of Service arbitration clauses alone cannot replace compliant product design and accurate disclosures.

On **[DoubleCheck Legal](https://contactdoublecheck.com/marketplace)**, consumer AI founders draft Terms of Service, minor-safety policies, crisis disclaimers, and App Store marketing reviews with AI—and have **licensed technology and consumer-protection attorneys** verify compliance with California SB 243 and New York law before launch.

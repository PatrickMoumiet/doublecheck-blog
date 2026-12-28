---
title: "AI Fair Use After Thomson Reuters v. ROSS & Bartz (2026)"
seoTitle: "AI Fair Use After ROSS & Bartz (2026) | DoubleCheck"
description: "Post-2026 AI copyright fair use guide covering Thomson Reuters v. ROSS, the $1.5B Bartz v. Anthropic settlement, Kadrey v. Meta, and provenance rules."
pubDate: "2026-12-28"
authorName: "DoubleCheck Legal Team"
faq:
  - question: "What did the Third Circuit hold in Thomson Reuters v. ROSS Intelligence (2026)?"
    answer: "On September 29, 2026, the U.S. Court of Appeals for the Third Circuit affirmed that ROSS Intelligence's copying of Westlaw copyrighted headnotes to train a non-generative legal search tool was not fair use—becoming the first U.S. federal appellate court to decide an AI training fair use dispute."
  - question: "How much was the Bartz v. Anthropic class-action settlement?"
    answer: "Following Judge William Alsup's ruling distinguishing lawful book training from retaining massive pirated shadow libraries, Bartz v. Anthropic resulted in a $1.5 billion class-action settlement that received final court approval in July 2026."
  - question: "Does Kadrey v. Meta mean scraping any copyrighted book for AI training is legal?"
    answer: "No. While Northern District of California summary judgment rulings held that plaintiffs failed to prove market substitution sufficient to defeat fair use for model training itself on that specific record, courts heavily scrutinize unlawful data acquisition, torrent seeding, and market-dilution evidence."
  - question: "What is the single biggest factor separating defensible AI training from infringement?"
    answer: "Data acquisition provenance and market substitution. Lawfully purchasing or licensing inputs for genuinely transformative analytical models sharply improves fair use posture, whereas bulk piracy or competing directly against an active licensing market (as in ROSS) triggers severe statutory exposure."
---

![AI Training Fair Use After ROSS and Bartz](/images/ai-fair-use-thomson-reuters-ross-bartz-anthropic-2026/grid.webp)

For years, AI startups, venture investors, and enterprise general counsel operated inside a legal vacuum on copyright fair use under **17 U.S.C. § 107**. That uncertainty decisively narrowed in 2026. Three landmark federal proceedings—the **Third Circuit's September 29, 2026 ruling in *Thomson Reuters v. ROSS Intelligence***, the **July 2026 final approval of the $1.5 billion settlement in *Bartz v. Anthropic***, and the ongoing precedent set by ***Kadrey v. Meta Platforms***—drew sharp, actionable boundary lines around how AI systems may legally acquire and train on copyrighted works.

The takeaway for commercial AI teams is neither "AI training is always illegal" nor "fair use is a blanket shield." Instead, federal courts have bifurcated liability along two razor-sharp axes: **lawful acquisition versus bulk piracy**, and **transformative generative synthesis versus direct market substitution**.

---

## 1. *Thomson Reuters v. ROSS Intelligence* (3d Cir. Sept. 29, 2026)

In the first federal appellate decision directly addressing AI training and fair use, the **U.S. Court of Appeals for the Third Circuit** affirmed summary judgment against legal-research startup ROSS Intelligence on **September 29, 2026**.

ROSS had hired a third-party contractor to create training memos closely tracking copyrighted **Westlaw headnotes**—editorial summaries written by attorney-editors synthesizing judicial opinions—and used them to train a competing AI-powered legal search engine. Reaffirming the district court's rejection of fair use under 17 U.S.C. § 107:
- **Factor One (Purpose and Character)**: The Third Circuit held ROSS's use was undeniably commercial and **minimally transformative**. Rather than generating novel expressive commentary, ROSS copied Westlaw's creative headnote expression to build a rival legal-research product performing the exact same commercial function.
- **Factor Four (Market Effect)**: The court emphasized concrete harm to **both Westlaw's primary subscription market and an emerging licensing market for AI training data**. Where a copyright holder can demonstrate realistic potential licensing revenue for structured training datasets, uncompensated copying cuts sharply against fair use.
- **The Non-Generative Caveat**: Crucially, the appellate opinion explicitly framed ROSS as a **non-generative** retrieval system that returned judicial opinions matching user queries rather than generating fresh prose. While generative LLM defendants argue *ROSS* is distinguishable, copyright plaintiffs now cite the Third Circuit's Factor Four licensing-market logic across every vertical AI sector—healthcare coding, financial research, tax guidance, and legal SaaS.

---

## 2. *Bartz v. Anthropic*: The $1.5 Billion Shadow-Library Lesson

If *ROSS* defined the ceiling for competing vertical tools, ***Bartz v. Anthropic*** in the Northern District of California delivered a historic warning on **data acquisition mechanics**.

Judge William Alsup drew an influential doctrinal divide between two distinct activities inside Anthropic's pipeline:
1. **Training on Lawfully Acquired Books**: Purchasing physical copies, scanning them cleanly into digital training formats, and using them to train Claude to generate new, non-infringing text weighed heavily in favor of **transformative fair use**.
2. **Retaining Massive Pirated "Shadow Libraries"**: Downloading millions of pirated books from unauthorized repositories to build a permanent, general-purpose central library—separate from any specific training run—was **not fair use** and exposed the company to catastrophic statutory copyright damages of up to $150,000 per willfully infringed work under **17 U.S.C. § 504(c)**.

Facing massive class-action statutory exposure on the shadow-library claims, Anthropic entered a landmark **$1.5 billion class-action settlement**, which received **final court approval in July 2026**. For startups and enterprise buyers alike, the financial math is unmistakable: even when a court accepts that neural weight training can be transformative, **sloppy ingestion pipelines and unauthorized bulk downloads can independently sink a company**.

---

## 3. *Kadrey v. Meta Platforms*: Narrow Wins, Evidentiary Fragility

In ***Kadrey v. Meta Platforms*** (N.D. Cal.), authors challenged Meta's training of Llama foundation models on copyrighted books. District court summary judgment rulings found narrow grounds favoring fair use for the *training computation itself* where plaintiffs failed to develop concrete empirical proof that the model's outputs diluted or substituted for the authors' book sales.

Yet *Kadrey* offers cold comfort to poorly advised startups:
- **Record-Dependent Outcomes**: The decision turned heavily on plaintiffs' failure to submit persuasive economic evidence of market dilution under Factor Four—a strategic gap future plaintiffs armed with *ROSS* and publisher-licensing benchmarks are aggressively closing.
- **Unresolved Acquisition Exposure**: Separate claims involving peer-to-peer **torrenting and "seeding"** (which distributes copyrighted files outward to third parties) remained far harder to shelter under fair use than passive statistical learning.

| Precedent (2025–2026) | AI Architecture | Fair Use Outcome | Primary Risk Driver |
| :--- | :--- | :--- | :--- |
| ***Thomson Reuters v. ROSS*** (3d Cir. 2026) | Non-generative legal search | **Denied** (affirmed) | Commercial substitution & active training licensing market. |
| ***Bartz v. Anthropic*** (N.D. Cal. 2026) | Generative LLM (Claude) | **Split** ($1.5B settlement) | Retaining pirated central libraries vs. lawfully bought scans. |
| ***Kadrey v. Meta*** (N.D. Cal.) | Open-weight LLM (Llama) | **Narrow defense** | Insufficient Factor 4 proof on record; seeding scrutiny. |

---

## 4. What About Output Copyright & Synthetic Data?

Modern AI litigation spans both **inputs** (training data) and **outputs** (registerable IP and downstream derivative risk). Teams relying on synthetic data generated via frontier APIs should note that *ROSS*'s licensing-market reasoning reinforces why vendors cannot casually claim synthetic datasets are "automatically clean." For full contract protection against memorization leakage and upstream distillation breaches, see our analysis of [synthetic data licensing and IP indemnification risks](/blog/ai-synthetic-data-indemnification-commercial-licensing-risk/). Likewise, on the output side, human creative contribution remains mandatory for federal copyright registration—review our guide to [U.S. Copyright Office AI registration guidance](/blog/us-copyright-office-ai-registration-guidance-human-authorship/).

---

## 5. Post-2026 Fair Use Audit Protocol for AI Companies

Whether you are pre-training a vertical model, running RAG/fine-tuning on industry manuals, or preparing for Series A/M&A IP due diligence, every AI company should execute a documented five-step copyright audit:

![Post-2026 Fair Use Audit Protocol](/images/ai-fair-use-thomson-reuters-ross-bartz-anthropic-2026/steps.webp)

1. **Source Lawfulness Verification**: Audit every dataset bucket to confirm lawful purchase, explicit API permission, public-domain status, or executed license. Permanently purge any dataset traceable to shadow libraries or torrent swarms and archive cryptographic deletion logs.
2. **Retrieval vs. Generative Mapping**: Document whether your product outputs verbatim/near-verbatim extracts competing directly with the source publisher (*high ROSS risk*) or synthesizes non-substituting analytical abstractions.
3. **Factor Four Market-Harm Assessment**: Check whether copyright owners already offer structured AI training licenses (legal publishers, news wires, academic presses, stock media). Where an active licensing market exists, skipping it destroys your Factor Four posture.
4. **Raw Corpus Isolation & Lifecycle Controls**: Never maintain a sprawling, multi-purpose raw repository of copyrighted works "just in case." Retain only what is necessary for active training, isolate raw files behind strict RBAC, and implement automated retention expirations.
5. **Privilege-Preserving Counsel Sign-Off**: Engage outside IP counsel to prepare written fair use assessments and tighten vendor warranties before closing institutional capital rounds or enterprise deals.

---

## 6. Turn Provenance Into a Competitive Moat

Enterprise buyers now routinely walk away from AI vendors that cannot answer a single procurement question: *"Prove every byte in your training and RAG pipeline was lawfully acquired."* Fair use litigation in 2026 confirmed that sloppiness in data engineering turns into nine- and ten-figure balance-sheet liability.

On **[DoubleCheck Legal](https://contactdoublecheck.com/marketplace)**, founders and general counsel combine rapid AI-assisted policy drafting with review by **licensed intellectual property attorneys** who audit training-data licenses, draft cleanroom provenance warranties, and strengthen IP indemnification schedules before diligence begins.

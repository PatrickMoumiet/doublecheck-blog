---
title: 'Delaware Franchise Tax: Assumed Par Value vs Authorized Shares Method'
description: 'How startup founders can recalculate Delaware franchise tax using the Assumed Par Value Capital Method to reduce massive bills before the March 1 deadline.'
pubDate: 'Nov 29 2026'
authorName: 'Patrick Moumiet'

seoTitle: 'Delaware Franchise Tax: Assumed Par Value Method Guide'

faq:
  - question: 'Why is my Delaware franchise tax bill so high for my early-stage startup?'
    answer: 'Delaware defaults to the Authorized Shares Method on notice bills. For a typical startup with 10 million authorized shares, this produces an initial assessment exceeding $85,000. Recalculating via the Assumed Par Value Capital Method typically cuts this to the minimum $400 statutory fee.'
  - question: 'What is the deadline for filing the Delaware annual report and franchise tax?'
    answer: 'Delaware C-Corporations must file their Annual Report and pay franchise tax by March 1 every year. Missing the deadline triggers an automatic $200 penalty and 1.5% compounding monthly interest on the outstanding tax balance.'
  - question: 'Where do I find Total Gross Assets for the Assumed Par Value calculation?'
    answer: 'Total Gross Assets must match the "Total Assets" figure reported on IRS Form 1120, Schedule L, line 15d. For pre-revenue or early-stage startups with nominal bank balances, this keeps the taxable capital base at the statutory minimum.'
---

Every January and February, first-time startup founders receive a shocking notice from the Delaware Division of Corporations: an annual franchise tax bill demanding tens of thousands of dollars. 

For an early-stage startup with 10,000,000 authorized shares, the default Delaware assessment frequently exceeds **$85,000**. However, Delaware law provides an alternative statutory computation—the **Assumed Par Value Capital Method**—that reduces this liability to the statutory minimum of **$400** for the vast majority of seed-stage companies.

Understanding the mechanics of 8 Del. C. § 503 is essential for preserving cash reserves and maintaining a clean Certificate of Good Standing ahead of venture financing.

![Delaware Franchise Tax Optimization](/images/delaware-franchise-tax-assumed-par-value-calculation-founders/grid.webp)

---

### The Two Statutory Methods Under Delaware Code § 503

The State of Delaware permits domestic corporations to calculate franchise tax using whichever method yields the lesser tax obligation:

#### 1. The Authorized Shares Method (The Default Trap)
The default computation assesses tax strictly on the volume of shares authorized in the Certificate of Incorporation, irrespective of capital raised, assets held, or share price:
- Up to 5,000 shares: **$175** (minimum tax)
- 5,001 to 10,000 shares: **$250**
- Each additional 10,000 shares or fraction thereof: **$85**
- Maximum tax: **$200,000**

Because venture-standard Delaware C-Corps authorize 10,000,000 shares at incorporation to build stock option pools, the Authorized Shares Method computes:
$$\text{Tax} = \$250 + \left(\frac{10,000,000 - 10,000}{10,000}\right) \times \$85 = \$250 + (999 \times \$85) = \$85,165$$

#### 2. The Assumed Par Value Capital Method (The Solution)
Under 8 Del. C. § 503(a)(2), corporations may recalculate their liability using their **Total Gross Assets** and **Total Issued Shares**. Tax is assessed at **$400 per $1,000,000** of assumed par value capital.

For an early-stage company whose assets are modest relative to its authorized stock pool, this calculation slashes the bill to the statutory minimum base of **$400** plus the **$50** annual filing fee ($450 total).

---

### Step-by-Step Calculation: Assumed Par Value Capital Method

To execute the recalculation on the Delaware Division of Corporations filing portal, founders require three concrete figures:
1. **Total Authorized Shares**: Listed in your Certificate of Incorporation (e.g., 10,000,000 shares).
2. **Total Issued Shares**: Actual shares held by founders, advisors, and angel investors (e.g., 5,000,000 shares).
3. **Total Gross Assets**: Stated asset balance from federal IRS Form 1120, Schedule L, line 15d (or end-of-year bank cash balance if Form 1120 is not yet filed).

![Assumed Par Value Recalculation Flow](/images/delaware-franchise-tax-assumed-par-value-calculation-founders/steps.webp)

#### The Formula in Action:
Suppose your startup has **10,000,000 authorized shares** ($0.0001 par value), **5,000,000 issued shares**, and **$100,000 in gross assets**:

1. **Calculate Assumed Par Value**:
   $$\text{Assumed Par Value} = \frac{\text{Total Gross Assets}}{\text{Total Issued Shares}} = \frac{\$100,000}{5,000,000} = \$0.020000$$
2. **Compare to Stated Par Value**:
   Compare the Assumed Par Value ($0.02) to the stated par value in the charter ($0.0001). Delaware requires using the higher figure ($0.02).
3. **Determine Assumed Par Value Capital**:
   Multiply the higher par value by the Total Authorized Shares:
   $$\text{Assumed Par Value Capital} = \$0.02 \times 10,000,000 = \$200,000$$
4. **Compute Tax Owed**:
   Delaware assesses $400 for each $1,000,000 of assumed capital (rounded up to the nearest million):
   $$\text{Tax Base} = \$1,000,000 \implies \text{Tax Due} = \$400$$

With the mandatory $50 filing fee, the total obligation is **$450.00**, eliminating over $84,500 in phantom liability.

---

### Critical Compliance Gates and Deadlines

- **Strict March 1 Filing Cutoff**: Domestic corporations must file their Annual Report and pay the tax by March 1 annually.
- **Statutory Penalties**: Late submissions trigger an automatic $200 state late fee and 1.5% compounding monthly interest on the outstanding tax balance.
- **Financing Consequences**: Unpaid franchise taxes result in corporate administrative voiding or loss of Good Standing, halting Series A legal diligence and blocking investor legal opinions.

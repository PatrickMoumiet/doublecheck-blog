---
title: 'Startup Down-Round Anti-Dilution: Broad-Based Weighted Average vs Full Ratchet'
description: 'Understand anti-dilution adjustments in startup down-rounds, comparing Broad-Based Weighted Average formulas against punitive Full Ratchet mechanics.'
pubDate: 'Nov 29 2026'
authorName: 'Patrick Moumiet'

seoTitle: 'Startup Anti-Dilution: Weighted Average vs Full Ratchet'

faq:
  - question: 'What is the mathematical difference between Broad-Based and Full Ratchet anti-dilution?'
    answer: 'Full Ratchet reduces the prior investor conversion price directly to the lowest new share price, regardless of how few shares are issued. Broad-Based Weighted Average accounts for both the price and the volume of new shares issued relative to fully diluted capitalization.'
  - question: 'Why do venture capital investors insist on anti-dilution provisions?'
    answer: 'Anti-dilution rights protect preferred stockholders against economic dilution if the company subsequently issues equity at a valuation lower than the price paid in the initial financing round.'
  - question: 'How does anti-dilution adjustment affect common stockholders and founders?'
    answer: 'When anti-dilution triggers, preferred shares convert into more shares of common stock upon an exit or IPO, shifting corporate equity ownership away from common stockholders and founders toward preferred investors.'
---

When market valuations compress or runway dwindles, venture-backed startups often face the prospect of raising a **down-round**—a financing event priced at a lower pre-money valuation than prior rounds. 

Down-rounds trigger anti-dilution price adjustments in the company’s Certificate of Incorporation. For founders and early employees holding common stock, the specific anti-dilution formula embedded in previous preferred stock financings dictates whether the team retains meaningful equity ownership or suffers severe cap table wipeout.

Understanding the mechanics of **Broad-Based Weighted Average**, **Narrow-Based Weighted Average**, and punitive **Full Ratchet** formulas is critical during venture negotiations and bridge restructurings.

![Down-Round Anti-Dilution Mechanics](/images/startup-bridge-round-down-round-anti-dilution-ratchets/grid.webp)

---

### The Anti-Dilution Spectrum: Three Core Mechanics

Anti-dilution mechanisms adjust the **Conversion Price** ($CP$) of preferred stock, which dictates the number of common shares each preferred share receives upon conversion:

$$\text{Common Shares Received} = \frac{\text{Original Issue Price}}{\text{Adjusted Conversion Price}}$$

Under standard NVCA (National Venture Capital Association) model documents, three formulations exist:

| Mechanism | Market Adoption | Founder Impact | How It Works |
| :--- | :--- | :--- | :--- |
| **Broad-Based Weighted Average** | **~95% (Standard)** | **Moderate** | Dilution factor weights both the lower price and the quantity of new shares against fully diluted capitalization. |
| **Narrow-Based Weighted Average** | **~4% (Aggressive)** | **High** | Excludes unissued option pools and warrants from the divisor, amplifying the conversion price drop. |
| **Full Ratchet** | **<1% (Distressed)** | **Severe** | Completely resets the conversion price to the new down-round price, ignoring the size of the round. |

---

### The Broad-Based Weighted Average Formula

The standard broad-based weighted average formula specified in Delaware venture charters is:

$$CP_2 = CP_1 \times \frac{A + B}{A + C}$$

Where:
- **$CP_1$**: The existing conversion price of the preferred stock prior to the down-round.
- **$CP_2$**: The adjusted conversion price resulting from the down-round.
- **$A$**: The total number of shares outstanding immediately prior to the new issuance on a fully diluted basis (including common stock, issued preferred stock, outstanding stock options, and unissued option reserves).
- **$B$**: The total number of common shares that the aggregate consideration received from the new issuance would purchase at the prior conversion price ($B = \frac{\text{Total Capital Raised}}{CP_1}$).
- **$C$**: The actual number of new shares issued in the down-round.

![Down-Round Anti-Dilution Execution Flow](/images/startup-bridge-round-down-round-anti-dilution-ratchets/steps.webp)

---

### Comparative Case Study: Series A Down-Round Impact

Consider a startup that raised a **$10M Series A at $2.00/share** ($5M preferred shares issued; $CP_1 = \$2.00$). 
- Pre-round capitalization: **10,000,000 fully diluted shares** ($A = 10,000,000$).
- The company faces distress and raises a **$2M bridge down-round at $0.50/share**.
- Number of new shares issued ($C$): $\frac{\$2,000,000}{\$0.50} = 4,000,000$ shares.
- Equivalent shares at prior price ($B$): $\frac{\$2,000,000}{\$2.00} = 1,000,000$ shares.

#### Outcome Under Broad-Based Weighted Average:
$$CP_2 = \$2.00 \times \frac{10,000,000 + 1,000,000}{10,000,000 + 4,000,000} = \$2.00 \times \frac{11,000,000}{14,000,000} = \$2.00 \times 0.7857 = \$1.5714$$

- The Series A preferred stock conversion price drops from **$2.00** to **$1.5714**.
- Each Series A share now converts into $\frac{\$2.00}{\$1.5714} = 1.2727$ common shares.
- Total Series A converted shares increase from 5,000,000 to **6,363,636 shares** (an extra 1.36M shares of dilution to common stockholders).

#### Outcome Under Full Ratchet:
Under Full Ratchet, the conversion price drops directly to the down-round price:
$$CP_2 = \$0.50$$

- Each Series A share now converts into $\frac{\$2.00}{\$0.50} = 4.0000$ common shares.
- Total Series A converted shares skyrocket from 5,000,000 to **20,000,000 shares**.
- **Result**: The Series A investors triple their share count, wiping out founder equity and cap table ownership.

---

### Strategic Restructuring Tools: Pay-to-Play and Carve-Outs

To neutralize destructive anti-dilution spirals during a downturn, startup boards and investors utilize two critical legal provisions:
1. **Pay-to-Play Covenants**: Existing preferred investors must participate pro-rata in the down-round to maintain their preferred stock privileges. Non-participating investors have their preferred stock forcibly converted into common stock, stripping their anti-dilution and liquidation preferences.
2. **Management Equity Carve-Outs**: When anti-dilution adjustments dilute common equity below retention thresholds, leading investors approve new incentive stock option grants or cash bonus carve-out pools to keep core executive talent aligned.

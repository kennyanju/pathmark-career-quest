# PathMark Design Direction

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## Brand & Audience
- **Product**: PathMark, an interactive personality, interest, cognitive reasoning, and career discovery quest.
- **Audience**: Young explorers (ages 10 to 13), secondary students (ages 14 to 17), and adults/career builders (ages 18+) in Nigeria and the United Kingdom.
- **Voice**: Clear, encouraging, plain-English, free of jargon and inflated claims. Never pretends to give a clinical IQ score; explains strengths as practical patterns for choosing subjects, hobbies, apprenticeships, degrees, or roles.

## Visual Language (Tactile Explorer)
- **Palette (Light Default — Warm Paper & Deep Ink)**:
  - Canvas background: `#FAF6EE`
  - Elevated card surface: `#FFFFFF`
  - Inset secondary surface: `#F1EAE0`
  - Primary ink: `#1B2230`
  - Secondary slate text: `#4A5568`
  - Interactive border / hairline: `#707A8A` (4.03:1 on `#FAF6EE`, 4.34:1 on `#FFFFFF`)
  - Core 1 (Forest Teal): `#0F5C53` (primary actions, progress completion, analytical/STEM markers)
  - Core 2 (Terracotta Ochre): `#B44318` (chapter stamps, warnings, creative/hands-on markers)
  - Deliberate Accent (Warm Amber): `#F59E0B` (active quest token / highlight moment with `#1B2230` ink)
- **Palette (Dark Toggle — Deep Ink Slate)**:
  - Canvas background: `#131822`
  - Elevated card surface: `#1D2433`
  - Inset secondary surface: `#263042`
  - Primary ivory text: `#F7F3EA`
  - Secondary text: `#C2C9D6`
  - Interactive border: `#7E8B9F`
  - Core 1 (Bright Seafoam Teal): `#4FD1C5`
  - Core 2 (Warm Amber-Coral): `#F6AD55`
  - Deliberate Accent: `#FBBF24` (with `#131822` text)
- **Typography**:
  - Headings: `Fraunces` (warm editorial serif that feels like a field guide rather than a sterile SaaS dashboard)
  - Body & UI Controls: `Plus Jakarta Sans` (open counters, high legibility for ages 10+ and dense scenario cards)
  - Numeric/Scores: `tabular-nums` for XP, timers, and fit percentages
- **Identity Motif**:
  - Tactile 2px solid borders with subtle 3px offset hard shadow on primary interactive cards (no soft floating blur everywhere) and numbered Chapter Trail stamps (`01` through `06`).
- **Radius & Elevation**:
  - Cards: `14px`
  - Controls & inputs: `10px`
  - Status stamps: `6px` (rectangular field-stamp feel, not generic pill clouds)
- **Motion (MOTION 2)**:
  - Purposeful transitions between question cards, chapter checkpoint reveals, and progress fill; respects `prefers-reduced-motion: reduce`; zero endless loops.

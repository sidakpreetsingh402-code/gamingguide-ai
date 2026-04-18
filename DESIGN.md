# GamingGuide.ai — Design Brief

## Visual Direction
Dark neon gaming interface. Immersive, premium, high-contrast. Cyan and magenta glowing accents on almost-black background. Inspired by arcade dashboards and gaming HUDs. No decoration — every element serves purpose.

## Tone & Differentiation
Professional gaming utility. Confident, accessible, fast. Neon accents signal "this is gaming tech, not generic SaaS." Every interaction has immediate visual feedback (glow pulse, state change).

## Color Palette

| Name | OKLCH | Purpose |
|------|-------|---------|
| Background | 0.06 0 0 | Deep black canvas |
| Foreground | 0.95 0 0 | Bright white text |
| Primary (Cyan) | 0.55 0.22 200 | Borders, interactive elements, focus states |
| Accent (Magenta) | 0.65 0.25 330 | CTAs, highlights, streak indicators |
| Card | 0.1 0.01 0 | Elevated surface |
| Destructive (Red) | 0.58 0.24 25 | Danger actions, Hard difficulty |
| Success (Lime) | 0.62 0.2 100 | Easy difficulty |
| Warning (Yellow) | 0.7 0.22 80 | Medium difficulty |

## Typography
**Display**: Space Grotesk (geometric, gaming-forward, confident)  
**Body**: Satoshi (approachable, reads crisp on dark backgrounds)  
**Mono**: JetBrains Mono (stats, code, game console aesthetic)

## Elevation & Depth
Cards elevated via neon borders + inset glow, not drop shadows. Background darker than cards. Borders thickened to 2px for gaming HUD feel.

## Structural Zones
| Zone | Treatment |
|------|-----------|
| Header | bg-background, border-b border-cyan, compact |
| Search | neon-border-cyan, cyan glow on focus |
| Game Cards | neon-border-magenta, magenta glow hover, float animation |
| Tip Cards | bg-card, neon-border-cyan, difficulty badge top-right |
| Streak Widget | neon-border-magenta, streak-pulse animation, stats use mono |
| Dashboard | grid layout, per-game chart cards, cyan/magenta bars |
| CTA Buttons | bg-accent (magenta), magenta glow, text-primary-foreground |

## Spacing & Rhythm
Mobile-first: 16px/24px/32px padding. Game cards: 12px gap. Breathing room around hero streak widget. Dense dashboard grid on desktop.

## Component Patterns
- **Buttons**: Magenta background, cyan glow on hover, 4px border-radius
- **Input**: Cyan border, inset cyan glow, dark placeholder
- **Cards**: Cyan or magenta border (context), float-gentle animation on hover
- **Badge**: Chart color (Easy=lime, Medium=yellow, Hard=red), mono font, 4px radius
- **Stat**: Mono font, text-glow-magenta, streak-pulse animation

## Motion
Entrance: float-gentle (3.5s, subtle Y translate). State: glow-border-pulse (2.5s, border intensity). Interaction: transition-smooth (0.3s all). Avoid bouncy/playful — gaming players expect smooth, professional motion.

## Constraints
- No drop shadows (glow/inset only)
- No gradients (solid OKLCH colors + glow effects)
- No rounded corners on game tiles (0–4px max)
- Magenta used sparingly: CTAs, streaks, highlights — not backgrounds
- High contrast: all text 0.95L on 0.06L background (AA+++)

## Signature Detail
Neon glow system: every interactive element responds with cyan or magenta glow on focus/hover. Streak counter pulses with double magenta glow (expansion effect). Game tile borders animate pulse on load. Unified "gaming dashboard" aesthetic across all screens.

---
name: Obsidian Ember
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e2bfb0'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#a98a7d'
  outline-variant: '#5a4136'
  surface-tint: '#ffb693'
  primary: '#ffb693'
  on-primary: '#561f00'
  primary-container: '#ff6b00'
  on-primary-container: '#572000'
  inverse-primary: '#a04100'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b6b5b4'
  tertiary: '#9ccaff'
  on-tertiary: '#003257'
  tertiary-container: '#6e9ccf'
  on-tertiary-container: '#003358'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbcc'
  primary-fixed-dim: '#ffb693'
  on-primary-fixed: '#351000'
  on-primary-fixed-variant: '#7a3000'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1c1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#d0e4ff'
  tertiary-fixed-dim: '#9ccaff'
  on-tertiary-fixed: '#001d35'
  on-tertiary-fixed-variant: '#104977'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Oswald
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Oswald
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Oswald
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Oswald
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Roboto Flex
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Roboto Flex
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Roboto Flex
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Roboto Flex
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-padding: 80px
  base-unit: 8px
---

## Brand & Style

The design system is a high-contrast, cinematic framework designed for tech-forward startups and creative professionals. It evokes an emotional response of power, precision, and "stealth" sophistication. By combining a deep, near-black environment with high-luminosity orange accents, the UI commands attention while maintaining a professional, focused atmosphere.

The aesthetic follows a **Minimalist-Glassmorphic** hybrid approach. It prioritizes clarity and whitespace but adds depth through translucent layers and subtle background blurs. The design relies on crisp typography and intentional color hits to guide the user through complex workflows without visual clutter.

## Colors

The palette is strictly optimized for dark environments to reduce eye strain and maximize the vibrance of the orange accents.

- **Primary (Ember):** A high-energy orange used for primary actions, progress indicators, and critical brand signals.
- **Surface Strategy:** The system uses "True Black" (`#0E0E0E`) for the base canvas to create infinite depth, while elevated components use slightly lighter charcoal tones to distinguish hierarchy.
- **Functional Colors:** Tertiary blues and error reds are desaturated to ensure they remain harmonious within the dark theme while still providing necessary semantic feedback.

## Typography

The system utilizes a high-contrast type pairing to balance impact with utility. 

**Oswald** is used for headlines to provide a bold, condensed, and authoritative look. The tight tracking and verticality of Oswald create a sense of urgency and modernism. **Roboto Flex** is used for all body and UI text to ensure maximum legibility and adaptability across different densities.

- Use **All Caps** for `label-sm` or high-level category markers to enhance the industrial aesthetic.
- For maximum impact, use the primary orange color for specific high-value keywords within headlines.
- Maintain generous line-height for body text to ensure readability against the dark background.

## Layout & Spacing

The layout follows a **fixed-width 12-column grid** on desktop and a **fluid 4-column grid** on mobile.

The spacing rhythm is governed by a strict **8px base unit**. All padding, margins, and component heights must be multiples of this unit to maintain a cohesive visual cadence. Large vertical gaps (80px+) are encouraged between major sections to emphasize the minimalist philosophy and let the content breathe. 

On mobile devices, content should stack vertically, and horizontal margins should be reduced to 20px to maximize the available screen real estate.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** rather than traditional drop shadows, keeping the UI sharp and modern.

- **Level 0 (Background):** Used for the global page background.
- **Level 1 (Cards/Surface):** Used for the primary content containers. These feature a subtle 1px border (White at 10% opacity) to create separation without adding bulk.
- **Level 2 (Modals/Overlays):** These use **Glassmorphism**. Apply a 20px background blur with a semi-transparent surface fill to suggest they are floating above the main interface.
- **Interactive State:** When an element is active or hovered, a soft primary-colored glow (20% opacity, 15px blur) can be applied to simulate light emission from the "ember" color.

## Shapes

The design uses a **Rounded** shape language to soften the high-contrast color palette, making the interface feel approachable despite its bold aesthetic.

- **Standard UI Elements:** Buttons, inputs, and chips use a consistent 0.5rem (8px) radius.
- **Structural Containers:** Larger layout blocks or hero cards should utilize the `rounded-lg` (1rem) or `rounded-xl` (1.5rem) tokens to create a nested visual hierarchy.
- **Pill Shapes:** Use fully rounded corners for status badges or tags to distinguish them from functional, rectangular action buttons.

## Components

### Buttons
- **Primary:** Solid Primary Orange fill with Dark Neutral text. The contrast should be striking.
- **Secondary:** Transparent background with a 1.5px Primary Orange border or a subtle 20% white border for lower emphasis.
- **Ghost:** Primary Orange text with no background or border.

### Input Fields
- Use the `surface-container-lowest` color for the field background.
- Include a subtle 1px border. On focus, the border transitions to Primary Orange with a soft outer glow.

### Cards
- Use the `neutral` surface color.
- Apply a 1px border of white at 10% opacity for definition. 
- Internal padding should be a minimum of 24px (`base-unit` * 3).

### Navigation & Chips
- Navigation items should use `label-md`. Active states are indicated by Primary Orange text.
- Chips for "Status" or "Tags" should be pill-shaped with a dark background and Primary Orange text or a small leading dot.

### Lists
- List items should be separated by a subtle `outline-variant` divider. Use `body-md` for primary list text and `label-sm` for metadata.
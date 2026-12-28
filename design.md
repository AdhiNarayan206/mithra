---
version: alpha
name: Content Architecture
description: A restrained editorial system with stark contrast, soft paper backgrounds, and a single vivid orange accent.
colors:
  primary: "#ff9100"
  secondary: "#232323"
  tertiary: "#dedede"
  neutral: "#f1eee7"
  surface: "#f4ece4"
  on-surface: "#232323"
  error: "#d92d20"
typography:
  headline-display:
    fontFamily: GeistSans
    fontSize: 80px
    fontWeight: 500
    lineHeight: 80px
    letterSpacing: 0px
  headline-lg:
    fontFamily: GeistSans
    fontSize: 53px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: 0px
  headline-md:
    fontFamily: GeistSans
    fontSize: 36px
    fontWeight: 400
    lineHeight: 43px
    letterSpacing: 0px
  headline-sm:
    fontFamily: GeistSans
    fontSize: 24px
    fontWeight: 400
    lineHeight: 29px
    letterSpacing: 0px
  body-lg:
    fontFamily: GeistMono
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: GeistMono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: GeistMono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: GeistMono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: GeistMono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: GeistMono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.04em
  mono-xs:
    fontFamily: GeistMono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 48px
  xl: 80px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "30px 8px"
    height: "74px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "30px 8px"
    height: "74px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "30px 8px"
    height: "74px"
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "12px"
  chip:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "6px 10px"
---

# Content Architecture

## Overview
Content Architecture feels like an experimental editorial product wrapped in a calm, minimal landing page. The tone is serious but not stiff: broad whitespace, restrained type, and a single electric orange accent create a polished, technical personality aimed at builders and product-minded audiences. The system balances monochrome utility with a tactile paper-like warmth, giving it a dense conceptual core inside a spacious composition.

## Colors
- **Primary (#ff9100):** A vivid Princeton Orange used sparingly for emphasis, notification dots, and moments that need immediate attention without breaking the quiet palette.
- **Secondary (#232323):** A near-black Armor Wash that anchors headlines, body copy, UI chrome, and the dark visual panel on the right side of the page.
- **Tertiary (#dedede):** A cool light gray used for secondary button fills and subdued interactive surfaces; it reads as functional and understated.
- **Neutral (#f1eee7):** The main page background, a warm paper tone that softens the overall contrast and supports the editorial feel.
- **Surface (#f4ece4):** A slightly warmer off-white used for raised or inset surfaces when a distinction from the page background is needed.
- **On-surface (#232323):** The default foreground color for readable text and controls on light backgrounds.
- **Error (#d92d20):** Reserved for validation states and destructive alerts; it should remain visually distinct from the orange accent.

## Typography
The system pairs GeistSans for display hierarchy with GeistMono for supporting and utility copy. Headlines are set in GeistSans with medium weight at large sizes, which gives the brand a modern, architectural clarity without feeling overly decorative. Body and interface text lean monospaced, reinforcing the technical, systems-oriented character seen in the screenshot.

Use `headline-display` and `headline-lg` for prominent marketing statements, `headline-md` and `headline-sm` for section headers and supporting titles, and the body styles for paragraphs and navigation labels. `label-sm` introduces subtle tracking for compact UI text, echoing the crisp, coded feel of the source. Uppercase is common in the source, especially for navigation and button labels, and should be used deliberately for short actions and metadata rather than long paragraphs.

## Layout
The page uses a spacious split composition: a large left text column and a dark visual canvas occupying the right half of the viewport. Content feels centered within generous page margins, with strong negative space above and below the hero copy. Spacing follows a restrained rhythm built around 4px, 12px, 20px, 48px, and 80px steps, which supports clear separation without visual noise.

Containers should favor broad, fixed-feeling sections over dense responsive packing, with large internal padding and minimal nesting. Cards and controls should sit on clean planes with enough breathing room to preserve the quiet editorial character. Section transitions can remain simple; the design relies more on composition and spacing than on grids, dividers, or ornament.

## Elevation & Depth
Depth is intentionally minimal. Most surfaces are flat, with hierarchy created through contrast, scale, and placement rather than shadow stacks or complex layering. The strongest depth cue is the black graphic panel, which reads as a distinct visual block against the paper background.

Where elevation is needed, use thin borders and subtle tonal shifts rather than heavy shadows. The card token should feel almost flush with the page, while interactive elements can use contrast and fills to indicate priority. Shadows, if introduced, should remain soft and understated to avoid fighting the editorial clarity.

## Shapes
The shape language is soft and approachable, dominated by large pill radii on buttons and compact 8px corners on cards. Interactive controls feel rounded and tactile, while containers stay modestly curved rather than fully organic. Overall, the system mixes utilitarian precision with a friendly, approachable edge.

Use `rounded.full` for buttons and prominent pills, `rounded.sm` for cards and inputs, and `rounded.none` only for truly text-like affordances. Avoid sharp, angular geometry for primary actions; the source favors smooth, familiar forms.

## Components
Buttons are a defining part of the system. `button-primary` uses a light gray fill with dark text, large horizontal padding, and a tall 74px minimum height, making it feel substantial and button-like. `button-secondary` is more outlined and transparent, useful for less prominent actions; it should remain visually lighter than primary buttons. `button-tertiary` is reserved for text-only or utility actions and should stay stripped down with no background chrome. Hover states can invert emphasis or move toward the orange `button-primary-hover` treatment, but motion and transitions should remain subtle.

Cards should follow the `card` token closely: paper-toned background, 1px border, modest 8px radius, and comfortable internal padding. They should not be shadow-heavy; the component is meant to support content rather than compete with it. Inputs should mirror card styling, with the same restrained radius and a clear, readable foreground color.

Chips and small status pills should use compact rounded forms and monospaced labels. Navigation and utility links should feel lightweight and typographic, not button-like. If icon buttons are used, keep them minimal and consistent with the same monochrome-on-paper visual system.

## Do's and Don'ts
- Do keep layouts airy and editorial, with substantial whitespace around hero content and controls.
- Do use GeistSans for headlines and GeistMono for body, labels, and technical UI text.
- Do reserve the orange accent for emphasis, active indicators, and key calls to action.
- Do favor flat surfaces, thin borders, and tonal contrast over dramatic shadows.
- Do keep buttons pill-shaped and tactile, especially for primary actions.
- Don't introduce bright secondary hues that compete with the orange accent.
- Don't over-round cards or panels; save full rounding for buttons and pills.
- Don't crowd the composition with dense grids, heavy dividers, or decorative UI noise.
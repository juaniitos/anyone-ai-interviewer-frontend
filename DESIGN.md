# Design System Strategy: The Intelligent Atelier

## 1. Overview & Creative North Star

**Creative North Star: "The Digital Curator"**

This design system moves away from the sterile, "SaaS-blue" aesthetics of traditional recruitment tools. Instead, it adopts the persona of a high-end editorial gallery. We treat AI-driven candidate data not as rows in a database, but as curated profiles in a premium dossier.

The system breaks the "template" look by utilizing **Intentional Asymmetry**. We favor oversized, left-aligned typography contrasted against expansive negative space. By utilizing the depth of deep charcoals and the warmth of editorial beiges, we create an environment that feels authoritative, discreet, and human-centric. Elements should overlap slightly—a candidate's image breaking the container of a content block—to suggest a fluid, intelligent interface that isn't bound by rigid, boxy constraints.

## 2. Colors

Our palette is a study in tonal depth. It avoids the harshness of pure black, opting instead for a layered charcoal foundation that feels "expensive."

- **Primary Backgrounds:** `surface` (#0e0e0e) and `surface_container` (#191a1a).
- **Secondary/Action:** `primary` (#c4c7ca) and `secondary` (#979eaa) provide a sophisticated, metallic-cool contrast.
- **Warm Accents:** The `tertiary` family (#fcf9f4 to #e8e5e0) introduces the "Warm Beige" element, used sparingly to highlight human-centric data or premium AI insights.

### The "No-Line" Rule

**Borders are a failure of hierarchy.** In this system, 1px solid borders are strictly prohibited for sectioning. Boundaries must be defined solely through background color shifts. To separate a sidebar from a main feed, transition from `surface_container_low` (#131313) to `surface` (#0e0e0e).

### Surface Hierarchy & Nesting

Treat the UI as a series of physical layers.

1. **Base Layer:** `surface` (#0e0e0e).
2. **Navigation/Content Blocks:** `surface_container` (#191a1a).
3. **Elevated Interacts:** `surface_container_high` (#1f2020) or `highest` (#252626).
   _Example:_ A candidate card should not have a border; it should be a `surface_container_high` element sitting on a `surface_container_low` background.

### The "Glass & Gradient" Rule

To evoke a "high-end AI" feel, floating modals and navigation bars should use **Glassmorphism**. Apply a semi-transparent `surface_bright` (#2b2c2c) with a `20px` backdrop-blur.
_Signature Texture:_ For primary CTAs, use a subtle linear gradient from `primary` (#c4c7ca) to `primary_dim` (#b6b9bd) at a 135-degree angle. This adds a "brushed aluminum" soul to the interface.

## 3. Typography

We use a dual-typeface system to balance technical precision with editorial elegance.

- **Display & Headlines (Manrope):** High-end and geometric. Use `display-lg` (3.5rem) for hero statements with a `-0.02em` letter-spacing. Manrope communicates the "AI" aspect—sharp, modern, and calculated.
- **Body & Titles (Inter):** The workhorse. Inter provides maximum readability for resumes and data points.
- **The Signature Shift:** Use `label-sm` (#acabab) in all-caps with `0.05em` letter-spacing for metadata. This mimics the look of a high-fashion architectural blueprint.

## 4. Elevation & Depth

We convey importance through **Tonal Layering**, not structural lines.

- **The Layering Principle:** Depth is achieved by stacking. A "Search" bar should be `surface_container_lowest` (#000000) inset into a `surface_container` (#191a1a) header, creating a "carved" rather than "pasted" look.
- **Ambient Shadows:** For floating elements (like a profile dropdown), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(0,0,0,0.4)`. The shadow must feel like a natural light occlusion, never a dark stroke.
- **The "Ghost Border" Fallback:** If accessibility requires a container edge, use a "Ghost Border": the `outline_variant` token (#474848) at **15% opacity**.
- **Glassmorphism:** Use for "floating" AI insights. The semi-transparency allows the charcoal backgrounds to bleed through, ensuring the UI feels like a single cohesive ecosystem rather than separate modules.

## 5. Components

### Buttons

- **Primary:** `surface_tint` (#c4c7ca) background with `on_primary` (#3d4044) text. `rounded-md` (0.375rem). No shadow.
- **Secondary:** Ghost style. `outline` (#757575) text with a `Ghost Border` that only appears on hover.
- **Tertiary (Warm):** `tertiary_fixed` (#f6f3ee) background for "Hire" or "Approve" actions to draw the eye with warmth.

### Input Fields

- **State:** Background should be `surface_container_lowest` (#000000).
- **Focus:** Transition the "Ghost Border" from 15% opacity to 100% `outline` (#757575). Do not use "glow" effects.

### Cards & Lists

- **Strict Rule:** No dividers. Use `Spacing 8` (2rem) to separate list items.
- **AI Insight Cards:** Use `secondary_container` (#353c46) with a subtle `tertiary` (#fcf9f4) left-accent bar (2px) to denote AI-generated content.

### Candidate Chips

- **Styling:** Small, `rounded-full`, using `surface_bright` (#2b2c2c) with `on_surface_variant` (#acabab) text. This keeps the interface clean and "low-noise."

## 6. Do's and Don'ts

### Do

- **Do** use asymmetrical layouts. Place a headline on the left and the primary action on the far right with vast empty space between.
- **Do** use `tertiary` (#fcf9f4) for high-value human data. It should feel like a spotlight on a dark stage.
- **Do** favor `title-lg` for names and `body-sm` for secondary details to create high-contrast information density.

### Don't

- **Don't** use 100% white (#FFFFFF). It breaks the sophisticated atmosphere. Use `on_surface` (#e7e5e5) instead.
- **Don't** use standard "Success Green" or "Warning Orange" unless absolutely necessary for errors. Use tonal shifts or the `tertiary` palette to indicate positive states.
- **Don't** use 1px dividers to separate content. If you feel the need for a line, use a 24px (Spacing 6) gap instead.

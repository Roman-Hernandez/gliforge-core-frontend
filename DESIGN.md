# Design System Specification: High-Performance IDE Aesthetic

## 1. Overview & Creative North Star
**Creative North Star: "The Kinetic Monolith"**

This design system is engineered for power users who value speed, precision, and deep focus. We are moving away from the "web page" metaphor and toward a "high-performance instrument" metaphor. The aesthetic is defined by **The Kinetic Monolith**: a dark, multi-layered environment where the UI feels carved out of a single obsidian block, illuminated by neon-gas accents. 

To break the "template" look, we utilize **intentional asymmetry**. Primary actions are not just buttons; they are luminous focal points. We reject traditional grid-bound layouts in favor of sophisticated tonal layering, where importance is signaled by the "glow" of the background rather than the thickness of a border.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep obsidian tones, punctuated by a "Developer Purple" that signifies logic, execution, and intelligence.

### The Core Palette
*   **Background:** `#131314` (The Void)
*   **Primary (Accent):** `#d0bcff` (Vibrant Purple Glow)
*   **Primary Container:** `#a078ff` (Deep Logic)
*   **Tertiary:** `#ffb869` (Warning/Attention Amber)

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts.
*   A section sitting on `surface` (`#131314`) should be differentiated by transitioning to `surface-container-low` (`#1c1b1c`).
*   This creates a "molded" look, similar to high-end hardware, rather than a "sketched" look.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the surface-container tiers to define importance:
1.  **Level 0 (Base):** `surface` (`#131314`) — The global canvas.
2.  **Level 1 (Sections):** `surface-container-low` (`#1c1b1c`) — Sidebars or secondary panels.
3.  **Level 2 (Active Areas):** `surface-container` (`#201f20`) — The main editor or work area.
4.  **Level 3 (Popovers/Modals):** `surface-container-highest` (`#353436`) — Elements that demand immediate focus.

### The "Glass & Gradient" Rule
To escape a flat, "Bootstrap-dark" feel:
*   **Glassmorphism:** Use `surface-bright` (`#3a393a`) at 60% opacity with a `24px` backdrop blur for floating menus and tooltips.
*   **Signature Textures:** Apply a subtle linear gradient to main CTAs (e.g., `primary` to `primary-container`) to simulate a backlit physical key.

---

## 3. Typography: Precise Editorial
We use **Inter** as a tool of precision. The scale is designed to handle dense information without sacrificing legibility.

*   **Display (Large/Medium):** Used for "Hero" stats or empty state titles. Tracking should be set to `-0.02em` to feel tighter and more "engineered."
*   **Headline & Title:** Used for panel headers. These should always be in `on-surface` (`#e5e2e3`) to ensure high contrast against the dark background.
*   **Label (Small/Medium):** The workhorse of the IDE. Used for metadata, line numbers, and micro-copy. Use `on-surface-variant` (`#cbc3d7`) to create a secondary visual tier.
*   **Monospace Integration (Optional):** While the system defaults to Inter, any code-specific blocks must utilize a high-readability mono font to maintain the "Developer-Native" feel.

---

## 4. Elevation & Depth
In this system, depth is **Tonal**, not structural.

### The Layering Principle
Depth is achieved by "stacking." Place a `surface-container-lowest` card on a `surface-container-low` section to create a soft, natural lift. This mimics the way light falls across an asymmetrical surface.

### Ambient Shadows
Avoid "Drop Shadows." Use **Ambient Glows**:
*   Shadows must be extra-diffused (blur: `32px` to `64px`) and extremely low-opacity (4%-8%).
*   The shadow color should be tinted with the `primary` purple token to simulate light bleeding from the accent elements onto the obsidian surface.

### The "Ghost Border" Fallback
If a border is required for accessibility, it must be a **Ghost Border**:
*   Use `outline-variant` (`#494454`) at **15% opacity**.
*   **Prohibited:** 100% opaque, high-contrast grey borders.

---

## 5. Components

### Buttons & Inputs
*   **Primary Button:** A solid block of `primary` (`#d0bcff`) with `on-primary` (`#3c0091`) text. Use `sm` (2px) or `md` (6px) corner radius—never fully rounded unless it’s a FAB.
*   **Input Fields:** No borders. Use `surface-container-high` (`#2a2a2b`) as the fill. On focus, add a 1px "Ghost Border" of the `primary` purple.

### Chips & Badges
*   **Status Chips:** Use `secondary-container` for a subtle, professional look. Avoid "traffic light" colors unless it is a literal error (`error` token: `#ffb4ab`).

### Cards & Lists
*   **Divider Forfeiture:** Forbid the use of divider lines. Separate list items using `8px` of vertical white space or a subtle hover state shift to `surface-container-highest`.

### Contextual Components
*   **The "Command Bar":** A floating, glassmorphic search input using `surface-container-highest` with a `20%` `primary` glow. This is the "brain" of the system.
*   **Activity Bar:** A narrow vertical strip using `surface-container-lowest` (`#0e0e0f`) to anchor the far left of the layout.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use vertical rhythm and whitespace to separate ideas.
*   **Do** use the `primary` purple sparingly—it is a laser, not a paint bucket.
*   **Do** ensure all text on `surface` meets AA accessibility standards using the `on-surface` tokens.

### Don't:
*   **Don't** use pure black (`#000000`). It kills the "material" feel of the UI.
*   **Don't** use standard "Material Design" shadows. They feel too much like a mobile app; we want a desktop-class IDE feel.
*   **Don't** use sharp 90-degree corners for large containers; use the `md` (`0.375rem`) scale to keep the "High-Performance" look from feeling "Brutalist."
# CLAUDE.md — KL FITNESS Website Development

## 1. Project Overview

Build a visually stunning, premium, modern, animated, single-page gym website for **KL FITNESS**.

This is a fitness and bodybuilding brand website designed to showcase the gym, attract potential members, communicate its facilities and training programs, and generate membership enquiries.

The website must look like a professionally designed premium fitness brand website — not a generic gym template.

### Primary Objectives

- Create a powerful first impression.
- Establish a premium and trustworthy fitness brand identity.
- Showcase gym facilities, programs, trainers and membership plans.
- Encourage visitors to enquire about memberships.
- Provide a seamless experience across desktop, tablet and mobile.
- Use meaningful animations and motion graphics to create an immersive experience.

### Existing Technology

The project is already initialized with:

- Next.js
- React
- JavaScript / JSX
- Tailwind CSS

**Important:** Inspect the existing project structure, package.json, configuration and installed dependencies before making changes. Do not unnecessarily recreate or overwrite the existing project.

---

# 2. Brand Identity & Design Direction

## Brand Name

KL FITNESS

## Design Concept

**Pure Black × Metallic Gold**

The visual identity must communicate:

- Strength
- Discipline
- Premium quality
- Confidence
- Power
- Performance
- Professionalism

Use a dark, cinematic, luxury bodybuilding aesthetic.

The website should feel like an exclusive fitness club with a strong athletic identity.

Avoid generic SaaS website styling.

Avoid excessive gradients, colorful backgrounds, unnecessary decorative elements and cartoon-style illustrations.

## Exact Color Palette

Use these colors consistently throughout the website.

| Purpose               | Hex Code |
| --------------------- | -------- |
| Main background       | #000000  |
| Secondary background  | #101010  |
| Card background       | #191919  |
| Elevated surface      | #242424  |
| Primary metallic gold | #D4AF37  |
| Light gold            | #F4D477  |
| Dark gold             | #A98224  |
| Metallic silver       | #BFC0C0  |
| Primary text          | #FFFFFF  |
| Secondary text        | #999999  |
| Muted text            | #707070  |
| Border                | #303030  |

### Color Usage Rules

- Use pure black as the dominant background.
- Use metallic gold for primary buttons, important highlights, active navigation and selected words.
- Use white for main headings.
- Use gray for descriptions and supporting content.
- Use silver for subtle secondary details.
- Avoid using gold everywhere. It should remain a premium accent.
- Do not introduce unrelated accent colors.

### Glassmorphism

Use subtle glass effects for:

- Navigation bar
- Floating membership cards
- Program cards
- Small information panels
- Modal dialogs

Example styling:

```css
background: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(18px);
-webkit-backdrop-filter: blur(18px);
border: 1px solid rgba(212, 175, 55, 0.16);
```

Glass effects must remain subtle and should not reduce readability.

---

# 3. Typography

Use premium, athletic typography.

### Heading Font

Preferred fonts:

- Bebas Neue
- Oswald

Use large uppercase headings with strong visual hierarchy.

### Body Font

Use:

- Inter

### Typography Guidelines

- Hero heading should be oversized and impactful.
- Use uppercase typography for major section headings.
- Highlight selected words with metallic gold.
- Use tight heading line heights.
- Keep paragraphs readable and concise.
- Use responsive typography with CSS clamp().

Example:

```css
.hero-title {
  font-size: clamp(3.5rem, 9vw, 8rem);
  line-height: 0.92;
  letter-spacing: -0.04em;
  text-transform: uppercase;
}
```

Load fonts efficiently using `next/font` where possible.

---

# 4. Required Libraries & Animation Stack

Use animation libraries strategically. Avoid animating everything.

## Required

### Framer Motion / Motion

Use for:

- Component entrance animations.
- Navigation transitions.
- Mobile menu animations.
- Card hover interactions.
- Modal animations.
- Button interactions.
- Staggered content reveals.
- Section-level animations.
- Animated counters.
- Image transitions.

Install if not already available:

```bash
npm install framer-motion
```

Use Framer Motion's `motion`, `AnimatePresence`, `useScroll`, `useTransform` and `useInView` where appropriate.

### GSAP

Use GSAP for advanced animation sequences.

Install:

```bash
npm install gsap
```

Use GSAP for:

- Hero entrance timeline.
- Complex text reveals.
- Image parallax.
- Scroll-triggered section animations.
- Horizontal gallery animation if appropriate.
- Advanced pinned scroll storytelling where it adds genuine value.

Use GSAP ScrollTrigger:

```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
```

Use React-safe cleanup and `gsap.context()`.

### Lenis Smooth Scrolling

Install:

```bash
npm install lenis
```

Use Lenis for refined smooth scrolling if compatible with the existing application.

Integrate it correctly with GSAP ScrollTrigger.

Do not create multiple competing animation loops.

## Optional Libraries

Inspect the project before deciding whether these are needed.

- `lucide-react` — icons.
- `react-countup` — statistics counters if useful.
- `clsx` — conditional classes.

Avoid unnecessary animation dependencies.

### Animation Responsibility

Use:

- Framer Motion for React component animations and interactions.
- GSAP for complex timeline-based and scroll-driven animations.
- CSS for simple hover effects, transitions and decorative effects.
- Lenis for smooth scrolling.

Do not implement the same animation using multiple libraries.

---

# 5. Website Architecture

Create a single-page website with the following sections in this exact order.

## SECTION 01 — NAVIGATION BAR

Create a premium, transparent, fixed navigation bar.

### Layout

Left:

- KL FITNESS logo.

Center:

- Home
- About
- Programs
- Trainers
- Membership
- Gallery
- Contact

Right:

- Join Now button.

### Design

- Transparent black background initially.
- On scrolling, transition to a blurred black glass background.
- Thin subtle gold/gray bottom border.
- White navigation text.
- Gold active navigation indicator.
- Gold CTA button.
- Smooth hover transitions.

### Interactions

- Smooth scroll to corresponding sections.
- Mobile responsive navigation.
- Animated mobile menu using AnimatePresence.
- Close mobile menu after selecting a section.
- Highlight the active section when practical.

Use a proper mobile menu icon.

---

## SECTION 02 — HERO SECTION

This is the most important section.

Create a full-screen cinematic gym hero.

### Visual Direction

Use a powerful bodybuilding athlete or fitness training photograph.

The hero should feature:

- Full-screen background image.
- Black gradient overlay.
- Strong contrast.
- Large typography.
- Metallic gold highlights.
- Subtle background parallax.
- Premium visual composition.

Do not use generic abstract gradients as the hero background.

### Suggested Content

Small label:

`WELCOME TO KL FITNESS`

Main heading:

`BUILT BY DISCIPLINE.`

`DEFINED BY STRENGTH.`

Highlight one phrase in metallic gold.

Description:

"Push beyond your limits. Build strength, improve performance and transform yourself with a fitness community that motivates you to become better every day."

CTA buttons:

- JOIN THE MOVEMENT
- EXPLORE PROGRAMS

Supporting detail:

- Scroll indicator.
- Small decorative gold line.
- Optional location label.

### Hero Animations

Implement a coordinated GSAP entrance timeline:

1. Background image reveals using a subtle scale animation.
2. Small label fades and moves upward.
3. Heading reveals line by line.
4. Gold-highlighted text enters with a slightly different timing.
5. Supporting paragraph fades upward.
6. CTA buttons animate into view.
7. Scroll indicator appears last.

Use staggered animation and refined easing.

Optional:

- Subtle background parallax on scroll.
- Very subtle floating gold decorative element.
- Cursor movement effect on desktop only if it does not hurt performance.

The hero must feel powerful, not overly animated.

---

## SECTION 03 — ABOUT KL FITNESS

### Heading

`MORE THAN A GYM.`

`A LIFESTYLE OF STRENGTH.`

### Layout

Create a two-column layout.

Left:

- Large gym interior photograph.
- Small overlapping information card.
- Subtle gold decorative border.

Right:

- About description.
- Brand philosophy.
- Short supporting content.
- Explore Membership CTA.

### Content

Introduce KL FITNESS as a place where members work towards strength, fitness, confidence and personal growth.

Do not invent the gym's founding year, number of members, achievements or history.

### Animation

- Image reveal using clip-path or scale.
- Heading reveal.
- Paragraph stagger.
- Supporting card enters with a subtle slide.

---

## SECTION 04 — WHY CHOOSE KL FITNESS

### Heading

`WHY TRAIN WITH US?`

Create six feature cards.

1. Modern Fitness Equipment
2. Professional Training Guidance
3. Strength & Conditioning
4. Personal Training Support
5. Motivating Fitness Environment
6. Member-Focused Approach

Only claim facilities or services that the gym actually offers. Treat these as editable content placeholders until verified.

### Card Design

- Dark charcoal surface.
- Subtle metallic border.
- Gold icon.
- White heading.
- Gray description.
- Subtle gold glow on hover.
- Small upward movement on hover.

### Animation

- Staggered card reveal.
- Icon hover interaction.
- Border color transition.
- Subtle card elevation.

Use Lucide icons where suitable.

---

## SECTION 05 — TRAINING PROGRAMS

### Heading

`TRAIN FOR YOUR GOALS.`

Showcase fitness programs using visually rich cards.

Programs:

1. Strength Training
2. Muscle Building
3. Weight Management
4. Cardio & Endurance
5. Personal Training
6. Functional Fitness

### Design

- Large photography-based cards.
- Dark gradient image overlays.
- Gold category labels.
- Bold uppercase headings.
- Short descriptions.
- Explore program CTA.

Use varied card layouts rather than identical repetitive boxes.

### Interactions

- Image scale on hover.
- Overlay transition.
- Gold arrow movement.
- Subtle card reveal on scroll.

---

## SECTION 06 — TRAINERS

### Heading

`GUIDANCE THAT BUILDS GREATNESS.`

Create professional trainer profile cards.

Each card should contain:

- Trainer photograph.
- Trainer name.
- Specialization.
- Experience.
- Short introduction.

Use realistic placeholder content only, clearly editable.

Do not claim actual trainer certifications, achievements or years of experience without verified information.

### Visual Direction

- Portrait photography.
- Dark backgrounds.
- Gold name highlights.
- Minimal typography.
- Elegant image transitions.

Optional:

- A profile details modal.
- Instagram link if available.

---

## SECTION 07 — MEMBERSHIP PLANS

This section is a major conversion point.

### Heading

`INVEST IN YOUR STRENGTH.`

Create three pricing cards:

### Monthly Membership

- 1 Month Access
- Gym Access
- Standard Facilities
- Membership Support

### Quarterly Membership

- 3 Months Access
- Gym Access
- Standard Facilities
- Membership Support

### Annual Membership

- 12 Months Access
- Gym Access
- Standard Facilities
- Membership Support

Make the prices configurable.

Do not invent real membership prices.

Use a placeholder such as:

`Contact for Pricing`

### Design

- Premium dark cards.
- Metallic gold borders.
- Large price typography.
- Gold highlighted recommended plan.
- Clear feature lists.
- Join Now button.

### Animations

- Cards stagger into view.
- Gold border reveal.
- Subtle hover elevation.
- Button hover feedback.

When visitors click Join Now, open a membership enquiry modal or scroll to the contact form with the relevant plan preselected.

---

## SECTION 08 — GYM GALLERY

### Heading

`INSIDE THE KL FITNESS EXPERIENCE.`

Create a premium photography gallery.

Include images representing:

- Gym interior.
- Dumbbells and weight plates.
- Strength training.
- Cardio equipment.
- Workout environment.
- Group training, if offered.

### Design

Use a visually interesting asymmetric grid or masonry-style layout.

Avoid a basic uniform grid.

### Interactions

- Image hover zoom.
- Subtle gold overlay.
- Click to open a lightbox.
- Next and previous navigation.
- Escape key closes lightbox.
- Accessible controls.

Use optimized images and lazy loading.

---

## SECTION 09 — MEMBER TRANSFORMATIONS

### Heading

`REAL EFFORT. REAL PROGRESS.`

Show member transformation stories.

Each item may include:

- Before and after photographs.
- Member name.
- Fitness goal.
- Short progress story.

Use placeholder layouts until real member photos and testimonials are provided.

Do not fabricate transformation results or imply that placeholder images represent actual KL FITNESS members.

Only use personal photographs with appropriate permission.

---

## SECTION 10 — TESTIMONIALS

### Heading

`WHAT OUR MEMBERS SAY.`

Create a premium testimonial slider.

Each testimonial can contain:

- Member name.
- Profile image, if available.
- Review.
- Star rating.

Use editable placeholder content, clearly marked for replacement.

### Interactions

- Smooth carousel transitions.
- Arrow controls.
- Pagination indicators.
- Touch swipe support.
- Pause automatic rotation while interacting.

Do not fabricate real customer reviews.

---

## SECTION 11 — CONTACT & LOCATION

### Heading

`YOUR FITNESS JOURNEY STARTS HERE.`

Create a visually appealing contact section.

### Left Column

- Gym address.
- Contact number.
- WhatsApp.
- Opening hours.
- Social media links.

### Right Column

Create an enquiry form:

- Full Name.
- Phone Number.
- Email Address (optional).
- Interested Membership.
- Message.

Submit button:

`START YOUR JOURNEY`

### Form Requirements

- Proper validation.
- Required-field indicators.
- Loading state.
- Success message.
- Error message.
- Accessible labels.

If no backend exists, create a clean frontend form integration point. Do not pretend an enquiry was submitted successfully without a working submission handler.

WhatsApp links should use configurable phone numbers.

Map and contact details should remain configurable.

---

## SECTION 12 — FINAL CALL TO ACTION

Create a full-width cinematic CTA section.

### Heading

`STOP WAITING. START BUILDING.`

Supporting text:

"Your strongest version is waiting. Take the first step today."

CTA:

`JOIN KL FITNESS`

Design:

- Dramatic fitness background image.
- Black overlay.
- Large white and gold typography.
- Subtle entrance animation.
- Strong visual separation from the footer.

---

## SECTION 13 — FOOTER

Include:

- KL FITNESS logo.
- Short brand description.
- Quick navigation.
- Programs.
- Contact information.
- Social media icons.
- Copyright information.

Design:

- Pure black background.
- Subtle top border.
- Gold accents.
- Minimal typography.

---

# 6. Advanced Motion Design Requirements

The website must feel animated and immersive while remaining professional.

Implement these motion effects thoughtfully.

### A. Text Reveal Animations

- Split hero heading into lines.
- Use staggered entrance animations.
- Use clip-path or overflow-based reveal where appropriate.
- Avoid unnecessary character-by-character animation on long paragraphs.

### B. Scroll-Based Animations

- Section heading reveal.
- Image parallax.
- Card stagger.
- Image clipping transitions.
- Subtle background movement.
- Progress indicator if appropriate.

### C. Hover Animations

- Gold button fill transition.
- Card elevation.
- Image scale.
- Icon movement.
- Underline reveal.
- Gold border glow.

### D. Page Loading

Create a short branded loading intro only if it enhances the experience.

It should:

- Show KL FITNESS branding.
- Use a minimal gold loading line or logo reveal.
- Complete quickly.
- Never block visitors unnecessarily.
- Respect reduced-motion preferences.

Do not introduce a long loading screen.

### E. Scroll Progress

Optionally create a thin metallic gold progress indicator at the top of the page.

### F. Motion Quality

Use smooth easing and restrained durations.

Suggested timing:

- Small interactions: 150–250ms.
- Component entrances: 400–700ms.
- Hero sequence: 800–1400ms overall.
- Complex image reveals: 700–1100ms.

Avoid excessive bounce effects.

---

# 7. Responsive Design

The website must be fully responsive.

Test at:

- Large desktop: 1440px.
- Standard laptop: 1280px.
- Tablet: 768px.
- Mobile: 390px.
- Small mobile: 320px.

### Desktop

- Large hero typography.
- Full navigation.
- Spacious section layouts.
- Rich photography.
- Multi-column card layouts.

### Tablet

- Adjust typography and grid layouts.
- Keep images visually balanced.
- Maintain comfortable spacing.

### Mobile

- Compact navigation.
- Mobile menu.
- Smaller hero typography.
- Optimized image crops.
- Single-column sections where appropriate.
- Touch-friendly buttons.
- No horizontal overflow.
- Sticky Join Now or WhatsApp CTA if appropriate.
- Ensure animation does not interfere with scrolling.

Never sacrifice usability for animation.

---

# 8. Image & Asset Guidelines

The existing KL FITNESS logo is the primary brand asset.

First inspect the existing project assets and use the available logo.

If it is missing, ask for the original logo file or use a clearly identified temporary placeholder.

Do not recreate or distort the logo.

### Image Style

Use high-quality, cinematic fitness photography.

Preferred subjects:

- Bodybuilders.
- Strength training.
- Dumbbells.
- Weightlifting.
- Gym interiors.
- Fitness equipment.
- Training sessions.

### Image Treatment

- Dark overlays.
- Dramatic lighting.
- High contrast.
- Black and gold visual harmony.
- Premium photography.

Use images from reliable sources or assets explicitly provided for the project.

Do not reference broken or invented image URLs.

Use `next/image` for optimized image rendering where appropriate.

Keep image URLs and asset paths centralized so they can be replaced easily.

---

# 9. Technical Architecture

Use a clean and maintainable Next.js architecture.

Prefer reusable components.

Suggested structure:

```text
src/
  app/
    layout.jsx
    page.jsx
    globals.css

  components/
    layout/
      Navbar.jsx
      Footer.jsx
      MobileMenu.jsx

    sections/
      Hero.jsx
      About.jsx
      WhyChooseUs.jsx
      Programs.jsx
      Trainers.jsx
      Membership.jsx
      Gallery.jsx
      Transformations.jsx
      Testimonials.jsx
      Contact.jsx
      FinalCTA.jsx

    ui/
      Button.jsx
      SectionHeading.jsx
      GlassCard.jsx
      AnimatedCounter.jsx
      EnquiryModal.jsx
      ImageLightbox.jsx

  data/
    gymData.js
    programs.js
    membershipPlans.js
    trainers.js
    testimonials.js

  hooks/
    useActiveSection.js

  lib/
    animations.js

  public/
    images/
      logo/
      hero/
      programs/
      trainers/
      gallery/
```

Adapt the structure if the existing project uses a different convention.

### Code Quality

- Use JSX, not TypeScript.
- Use functional React components.
- Use reusable UI components.
- Keep content in data files where possible.
- Avoid massive components.
- Avoid unnecessary dependencies.
- Avoid duplicated animation logic.
- Use semantic HTML.
- Follow React best practices.
- Avoid direct DOM manipulation outside properly managed GSAP contexts.
- Clean up event listeners and animation instances.
- Use client components only where interactivity is required.

### Tailwind CSS

Use the project's existing Tailwind configuration.

Maintain consistent design tokens.

Avoid excessive arbitrary values where reusable utilities or theme tokens are more suitable.

Use CSS modules or global CSS for complex animation styles if needed.

---

# 10. Performance & Accessibility

A visually rich website must still be fast.

Requirements:

- Use optimized images.
- Lazy-load below-the-fold images.
- Avoid unnecessarily large video backgrounds.
- Avoid expensive animations on mobile.
- Prevent layout shifts.
- Avoid excessive use of backdrop-filter.
- Keep JavaScript bundles under control.
- Use GPU-friendly transforms where appropriate.
- Avoid animating layout-heavy properties unnecessarily.
- Respect `prefers-reduced-motion`.
- Maintain accessible color contrast.
- Use keyboard-accessible navigation.
- Add descriptive alt text.
- Ensure visible focus states.
- Ensure forms have accessible labels.

If reduced motion is enabled, provide simpler transitions or disable non-essential motion effects.

---

# 11. SEO Requirements

Implement:

- Appropriate page title.
- Meta description.
- Open Graph metadata.
- Favicon.
- Semantic heading structure.
- Image alt attributes.
- Local business structured data only when accurate business information is available.

Suggested title:

`KL FITNESS | Strength. Discipline. Transformation.`

Suggested description:

`Discover KL FITNESS — your destination for strength training, muscle building and fitness. Explore our training programs and membership options.`

Do not invent a location or contact information.

---

# 12. Important Content Rules

Use these as design content, not as verified business claims.

- Do not invent gym addresses.
- Do not invent phone numbers.
- Do not invent membership prices.
- Do not invent trainer credentials.
- Do not invent member statistics.
- Do not invent customer reviews.
- Do not invent transformation stories.
- Do not claim equipment or services that have not been confirmed.

Centralize editable business information in data files.

Use clear placeholders where actual information is unavailable.

---

# 13. Development Workflow

Follow this order.

### Step 1 — Inspect

- Inspect the existing Next.js project.
- Check dependencies.
- Check Tailwind configuration.
- Inspect existing public assets.
- Locate the KL FITNESS logo.
- Understand the existing routing and styling structure.

### Step 2 — Plan

- Establish design tokens.
- Set up fonts.
- Define reusable components.
- Plan animation responsibilities.
- Prepare the content data structure.

### Step 3 — Build

Implement the page in this sequence:

1. Global styles and design system.
2. Navbar.
3. Hero.
4. About.
5. Why Choose Us.
6. Programs.
7. Trainers.
8. Membership.
9. Gallery.
10. Transformations.
11. Testimonials.
12. Contact.
13. Final CTA.
14. Footer.

### Step 4 — Animate

- Integrate Framer Motion.
- Integrate GSAP and ScrollTrigger.
- Integrate Lenis if appropriate.
- Implement animation cleanup.
- Add reduced-motion handling.
- Verify that animations do not conflict.

### Step 5 — Test

- Run the development server.
- Check all sections.
- Test navigation.
- Test all CTA buttons.
- Test enquiry form validation.
- Test mobile menu.
- Test image lightbox.
- Test all responsive breakpoints.
- Check console errors.
- Check for hydration errors.
- Check for horizontal overflow.
- Verify performance.

### Step 6 — Final Polish

- Refine spacing.
- Improve image cropping.
- Refine typography.
- Ensure gold is used consistently.
- Remove unnecessary visual elements.
- Make animations feel smooth and intentional.
- Ensure every section looks professionally designed.

---

# 14. Final Design Quality Expectations

The final website should look like a premium fitness brand with:

- A cinematic full-screen hero.
- Oversized athletic typography.
- Pure black backgrounds.
- Metallic gold highlights.
- Beautiful gym photography.
- Elegant glassmorphism.
- Smooth GSAP animations.
- Refined Framer Motion interactions.
- Premium hover effects.
- Visually interesting section transitions.
- Strong responsive layouts.
- Clear membership enquiry CTAs.

### Strict Design Rules

DO NOT:

- Create a generic SaaS landing page.
- Use excessive gold gradients.
- Use colorful neon effects.
- Use cartoon illustrations.
- Use repetitive card layouts everywhere.
- Animate every single element.
- Use fake testimonials or statistics.
- Use placeholder lorem ipsum.
- Leave dead buttons.
- Ignore mobile responsiveness.
- Sacrifice performance for animations.

DO:

- Think like a premium fitness brand designer.
- Use strong visual hierarchy.
- Use cinematic imagery.
- Make the website feel powerful and confident.
- Use gold selectively.
- Create memorable motion experiences.
- Build reusable, maintainable components.
- Ensure the website generates membership enquiries.

## Final Instruction

Act as a senior frontend engineer, motion designer and premium digital experience designer.

First inspect the existing codebase and assets.

Then implement the complete KL FITNESS single-page website according to this specification.

Do not stop after generating a plan or creating only the hero section.

Build the complete working website, run it, inspect it at desktop and mobile sizes, fix issues and refine the visual quality before considering the task complete.

Prioritize exceptional visual quality, smooth motion, responsiveness, maintainability and conversion-focused design.

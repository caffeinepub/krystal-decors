# Krystal Decors

## Current State

The Krystal Decors luxury interior design website is a multi-page React application with:

### Header Component
- Logo displayed in circular container with placeholder/generic icon
- Logo file path: `/assets/uploads/Qhwp62P7-1.webp` (incorrect path)
- Actual logo location: `/assets/Qhwp62P7.webp`
- Header uses dynamic text colors based on scroll state
- Company name "Krystal Decors" with tagline "Live Magnificent"

### Services Page
- Hero section with white "OUR SERVICES" heading on emerald green (`bg-primary`) background
- Service cards with dark backgrounds and white text
- Process overview section
- CTA section with emerald green background

### Site-wide Color Issues
- Inconsistent text contrast across pages
- Some sections have poor readability (white text on light backgrounds, dark text on dark backgrounds)
- Services section text not optimized for dark backgrounds

### Current Color Palette
- Primary (emerald green): `#0a2314`
- Accent (gold): `#d4af37`
- Background colors: mix of emerald green, black, and white/ivory
- Text colors: mix of white, black, and default foreground colors

## Requested Changes (Diff)

### Add
- None (all changes are modifications)

### Modify

#### 1. Header Logo
- **Current**: Uses incorrect path `/assets/uploads/Qhwp62P7-1.webp` showing placeholder
- **Change to**: Use correct path `/assets/Qhwp62P7.webp` to display full Krystal Decors logo (architectural icon + text) in circular container

#### 2. Site-wide Text Contrast Rules
Apply consistent contrast rules across ALL pages (Home, About, Services, Portfolio, Furniture, Contact):

**Light text on dark backgrounds:**
- Use cream/ivory/white text (`text-primary-foreground` or `text-white` or `text-cream-50`) on:
  - Emerald green sections (`bg-primary`)
  - Black sections (`bg-black` or `bg-slate-900`)
  - Dark card backgrounds

**Dark text on light backgrounds:**
- Use dark text (`text-primary`, `text-foreground`, `text-slate-900`) on:
  - White/ivory sections (`bg-background`, `bg-white`)
  - Light muted sections (`bg-muted`)
  - Light card backgrounds

#### 3. Services Page Specific Fixes
- **Hero Section**: Keep emerald green background, ensure heading and description use light cream/ivory text
- **Service Cards**: Keep black/dark backgrounds, update all text (titles, descriptions, feature lists) to cream/ivory/gold for readability
- **Process Overview**: Ensure process cards on light background use dark text
- **CTA Section**: Keep emerald green background, ensure all text is light cream/white

#### 4. HomePage Adjustments
- **Hero Section**: Light text on dark overlay/image
- **Services Overview Section**: If dark background, light text; if light background, dark text
- **Client Stories/Testimonials**: Fix black-on-black issue - use light backgrounds with dark text OR dark backgrounds with light text
- **Featured Projects**: Ensure card text has proper contrast with backgrounds

#### 5. About, Portfolio, Furniture, Contact Pages
- Review all sections and apply light-on-dark / dark-on-light contrast rules consistently
- Fix any readability issues with testimonials, descriptions, headings

### Remove
- None

## Implementation Plan

1. **Update Header Component**
   - Change logo image path from `/assets/uploads/Qhwp62P7-1.webp` to `/assets/Qhwp62P7.webp`
   - Ensure circular container properly displays the full logo

2. **Audit and Fix Text Contrast on Services Page**
   - Update hero section text colors to cream/ivory
   - Update all service card text to light colors (cream/ivory/gold)
   - Ensure feature lists use light text with proper Check icon color
   - Verify process cards use appropriate contrast
   - Update CTA section text to light colors

3. **Audit and Fix Text Contrast on HomePage**
   - Fix Client Stories/Testimonials section readability (reported as black-on-black)
   - Update hero text to ensure visibility on dark overlay
   - Review services overview section contrast
   - Review featured projects card text contrast

4. **Audit and Fix Text Contrast on Other Pages**
   - About page: Apply light-on-dark / dark-on-light rules
   - Portfolio page: Ensure gallery overlays and text are readable
   - Furniture page: Ensure product card text is readable
   - Contact page: Ensure form labels and text have proper contrast

5. **Validation**
   - Run typecheck to ensure no TypeScript errors
   - Run lint to ensure code quality
   - Run build to ensure production build succeeds
   - Visual review of all 6 pages for text readability

## UX Notes

### Brand Aesthetic
- Maintain luxury feel with emerald green and gold palette
- Cream/ivory text (#f5f5dc, #fffef7) provides elegant contrast on dark backgrounds
- Dark charcoal/black text provides strong contrast on light backgrounds

### Readability Priority Sections
- Services page hero and cards (most critical - reported by user)
- Client Stories/Testimonials (reported as black-on-black)
- All page headings and body text

### Logo Integration
- Full logo (icon + text) in circular container maintains brand recognition
- Logo should remain clickable to return to homepage
- Hover states should maintain visibility

### Accessibility
- Ensure WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
- Light text on dark: use colors with luminance ≥ 80% on backgrounds ≤ 20%
- Dark text on light: use colors with luminance ≤ 20% on backgrounds ≥ 80%

# Design Guidelines for Shots & Stories Wedding Photography Portfolio

## Design Approach
**Reference-Based Approach**: Inspired by Tales of You's minimal aesthetic with clean white backgrounds, elegant typography, and image-focused layouts. The design emphasizes visual storytelling while maintaining professional elegance.

## Core Design Elements

### Color Palette
**Light Mode Primary**: 
- Primary: 240 5% 6% (charcoal black for text)
- Secondary: 240 5% 96% (soft white background)
- Accent: 240 8% 85% (light gray for subtle elements)

**Dark Mode**: Minimal implementation - this is a photography portfolio where light mode showcases images best

### Typography
- **Primary Font**: Inter or Poppins from Google Fonts
- **Hierarchy**: 
  - Hero titles: 48px-64px, light weight
  - Section headers: 32px-40px, medium weight  
  - Body text: 16px-18px, regular weight
  - Captions: 14px, light weight

### Layout System
**Tailwind Spacing Units**: Primarily use 4, 8, 12, 16, 24 for consistent rhythm
- Container max-width: 1200px with responsive padding
- Section spacing: py-24 for desktop, py-16 for mobile
- Grid gaps: gap-4 for tight grids, gap-8 for spacious layouts

### Component Library

**Navigation**
- Minimal top bar with logo left, menu items right
- Mobile: Hamburger menu with overlay
- Sticky navigation with subtle shadow on scroll

**Hero Section**
- Full viewport height with large background image
- Centered text overlay with brand name and tagline
- Minimal navigation overlay
- Single CTA button (variant="outline" with blurred background)

**Gallery Grids**
- Masonry-style layout using CSS Grid
- 3-4 columns on desktop, 2 on tablet, 1 on mobile
- Hover effects: subtle scale and overlay
- Lazy loading for performance

**Couple Portfolio Pages**
- Large hero image for each couple
- Story text section with wedding details
- Photo grid (3-4 columns)
- Embedded Vimeo player with custom styling
- Navigation to next/previous couples

**Contact Form**
- Simple floating labels
- Minimal styling with subtle borders
- Social media icons as outlined buttons
- WhatsApp, Instagram, email quick links

### Images
**Required Images**:
- **Hero Background**: Large, stunning wedding photograph showcasing candid moment (couple laughing, dancing, or intimate moment)
- **Gallery Thumbnails**: 12-15 curated best photos in various orientations
- **Couple Portfolio Heroes**: 4 signature photos for each couple's page
- **About Section**: Behind-the-scenes or portrait of photographer
- **All images**: High-resolution, optimized for web, with consistent color grading

### Animations
- Minimal and purposeful only:
  - Smooth scroll transitions
  - Subtle hover effects on images (scale: 1.05)
  - Fade-in on scroll for sections
  - No distracting animations that compete with photography

### Key Design Principles
1. **Image-First**: Photography is the star - everything else is supporting
2. **Breathing Room**: Generous whitespace between elements
3. **Timeless Elegance**: Avoid trendy elements that may date quickly
4. **Performance**: Fast loading is crucial for image-heavy site
5. **Mobile Excellence**: Touch-friendly navigation and image viewing

### Special Considerations
- Vimeo embeds: Custom player styling to match site aesthetic
- Image optimization: WebP format with JPEG fallbacks
- SEO: Proper alt tags for all images
- Social sharing: Meta tags for portfolio pieces

This design creates a sophisticated, gallery-like experience that lets the stunning wedding photography speak for itself while providing intuitive navigation and professional presentation.
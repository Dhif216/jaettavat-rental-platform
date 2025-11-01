# Mouadh Dhif - UX/UI Designer Portfolio

A modern, sleek portfolio website built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Features

### 🎨 Design Highlights
- **Modern Hero Section** with animated gradient blobs and smooth parallax effects
- **Responsive Design** that works beautifully on all devices
- **Dark Mode Support** with seamless theme switching
- **Smooth Animations** including hover effects, transitions, and scroll animations
- **Clean Typography** using Inter and Playfair Display fonts
- **Gradient Accents** with purple, pink, and blue color scheme

### 📱 Sections

1. **Hero Section**
   - Eye-catching animated background with gradient blobs
   - Professional introduction with call-to-action buttons
   - Smooth scroll indicator

2. **About Section**
   - Personal introduction and design philosophy
   - Key statistics (5+ years experience, 50+ projects, 20+ clients)
   - Elegant card design with gradient borders

3. **Featured Projects**
   - 6 project showcases with categories
   - Interactive hover effects
   - Gradient borders matching project themes
   - Case study links (ready to be connected)

4. **Skills & Tools**
   - 12 key skills with interactive badges
   - Hover effects showing skill proficiency levels
   - Clean, modern badge design

5. **Contact Section**
   - Clear call-to-action
   - Email and LinkedIn buttons
   - Social media links (Dribbble, Behance, Twitter, GitHub)

6. **Footer**
   - Copyright information
   - Professional branding

## Tech Stack

- **Framework**: Next.js 15.2.4
- **React**: 19.1.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI primitives
- **Fonts**: Google Fonts (Inter, Playfair Display)
- **Theme**: next-themes for dark mode

## Getting Started

### Installation
```bash
npm install --legacy-peer-deps
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Production
```bash
npm start
```

## Customization

### Update Personal Information
Edit `/app/page.tsx` to update:
- Name and title
- About section content
- Project details
- Skills list
- Contact information
- Social media links

### Modify Colors
The portfolio uses a purple-pink-blue gradient theme. To change colors:
1. Update gradient values in `/app/page.tsx`
2. Modify Tailwind color classes throughout components

### Add Real Projects
Replace the placeholder project data in `/app/page.tsx` with actual project information:
- Add project images
- Link to case studies
- Update descriptions and categories

### Connect Social Links
Update the href attributes in the Contact section with your actual social media profiles.

## Components

### ProjectCard (`/components/project-card.tsx`)
Reusable card component for showcasing projects with:
- Custom gradient borders
- Hover animations
- Category badges
- Call-to-action links

### SkillBadge (`/components/skill-badge.tsx`)
Interactive skill badge with:
- Hover effects
- Optional proficiency indicators
- Clean, modern styling

## Performance

- ✅ Static site generation for optimal performance
- ✅ Optimized images and fonts
- ✅ Minimal JavaScript bundle size
- ✅ Fast page loads

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This portfolio template is created for Mouadh Dhif. Feel free to customize and use it for your own portfolio.

---

Built with ❤️ using Next.js and Tailwind CSS

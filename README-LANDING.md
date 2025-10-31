# 🏢 KancraOne Landing Page

A modern, responsive landing page for KancraOne ERP system built with **Next.js 15**, **TypeScript**, and **Tailwind CSS** featuring a stunning black and red gradient theme.

## ✨ Features

- **Modern Design**: Sleek black and red gradient theme with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **TypeScript**: Full type safety and better development experience  
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Next.js 15**: Latest Next.js with App Router and React Server Components
- **Performance Optimized**: Fast loading with modern web optimization techniques
- **SEO Ready**: Proper meta tags and structured data

## 🎨 Design Theme

The landing page features a sophisticated black and red gradient theme that represents:
- **Black**: Professional, modern, enterprise-grade reliability
- **Red**: Energy, innovation, and business growth
- **Gradients**: Smooth transitions and modern visual appeal

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 20.9.0 or higher
- **npm**: Version 9.0.0 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kancralabs/kancraone-landing-page.git
   cd kancraone-landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main landing page
├── components/
│   ├── Navigation.tsx       # Header navigation component
│   ├── Hero.tsx            # Hero section with animated gradients
│   ├── Features.tsx        # Key features section
│   ├── Modules.tsx         # Core modules overview
│   ├── UseCases.tsx        # Industry use cases
│   ├── Footer.tsx          # Footer with links and contact info
│   └── index.ts            # Component exports
├── tailwind.config.ts       # Tailwind configuration with custom gradients
└── tsconfig.json           # TypeScript configuration
```

## 🎯 Sections Overview

### 🔝 Navigation
- Fixed header with smooth scroll navigation
- Mobile-responsive hamburger menu
- CTA buttons with gradient effects

### 🚀 Hero Section
- Animated gradient background
- Dynamic text animations
- Call-to-action buttons
- Statistics showcase

### ✨ Features Section
- 8 key highlights of KancraOne
- Interactive hover effects
- Modular architecture emphasis

### 🧩 Modules Section
- 4 core modules: ERP Core, WMS, TMS, User Management
- Detailed feature lists
- Visual module representation

### 📈 Use Cases Section
- 6 industry-specific applications
- Manufacturing, Distribution, Logistics, Retail, Government, Energy
- Interactive cards with industry tags

### 📞 Footer
- Comprehensive link organization
- Newsletter signup
- Social media links
- Contact information

## 🎨 Custom Gradients

The project includes several custom gradient classes:

```css
/* Background gradients */
bg-gradient-hero          /* Main hero gradient */
bg-gradient-red-black     /* Red to black gradient */
bg-gradient-black-red     /* Black to red gradient */
bg-gradient-diagonal      /* Diagonal multi-stop gradient */

/* Animation */
gradient-animation        /* Animated gradient backgrounds */
```

## 🔧 Customization

### Colors
Modify the color palette in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Red color scale
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    // ... more shades
  }
}
```

### Gradients
Add custom gradients in `tailwind.config.ts`:

```typescript
backgroundImage: {
  'your-gradient': 'linear-gradient(135deg, #000000 0%, #dc2626 100%)',
}
```

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

## ⚡ Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for excellent user experience
- **Images**: Optimized with Next.js Image component
- **CSS**: Minimal bundle size with Tailwind CSS purging

## 🛠️ Development

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript type checking
```

### Code Quality

- **ESLint**: Configured with Next.js best practices
- **TypeScript**: Strict mode enabled
- **Prettier**: Code formatting (recommended)

## 📄 About KancraOne

KancraOne is a modern, modular, and scalable Enterprise Resource Planning (ERP) system designed to streamline and digitize complex business operations. It provides a complete end-to-end solution covering:

- **ERP Core**: Financial and operational management
- **WMS**: Warehouse Management System
- **TMS**: Transportation Management System  
- **User Management**: Comprehensive access control

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add some feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💼 Maintainer

**Putra Mahardika** - Founder of KancraOne
- Email: contact@kancraone.com
- GitHub: [@kancralabs](https://github.com/kancralabs)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first approach
- Vercel for hosting and deployment platform
- The open-source community for inspiration

---

**Build your ERP your way — with KancraOne** 🚀
# 🎨 PrintCraft - Custom Printing & Personalized Gifts

A modern, interactive web application for designing and ordering custom products: **T-Shirts, Mugs, Caps, and Personalized Gifts**. Customers design online and contact you directly via WhatsApp/Email to place orders.

✨ **Now featuring multi-product showcase and enhanced designer!**

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Three.js](https://img.shields.io/badge/Three.js-Latest-orange)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## 🎯 Simple & Direct Approach

**No databases, no payments, no complications!** Customers design their products and contact you directly through WhatsApp or email with their design specifications.

### 🛍️ Products Offered
- **👕 Custom T-Shirts** - Full interactive designer available
- **☕ Custom Mugs** - Contact for customization
- **🧢 Custom Caps** - Contact for customization
- **🎁 Gifting Solutions** - Complete custom gifting services

## ✨ Features

### 🏠 Home Page
- Modern, animated hero section with gradient effects
- **Product Showcase**: 4 custom product categories (T-Shirts, Mugs, Caps, Gifting Solutions)
- Interactive product cards with beautiful gradient icons
- Smooth scroll animations with Framer Motion
- Feature showcase and call-to-action sections
- Dedicated contact section for custom orders

### 👕 Interactive Designer (Fabric.js Canvas)
- **2D T-Shirt Canvas**: Real-time design canvas using Fabric.js - perfect for T-shirt printing
- **Drag & Drop**: Move, resize, and rotate any element intuitively
- **Image Upload**: Upload logos/images (PNG, JPG, SVG) with drag-to-position
- **Text Editor**: Add custom text with font size (12-72px) and color controls
- **Color Picker**: Change T-shirt color with instant preview (8 preset colors + custom picker)
- **Interactive Controls**: Select, resize corners, rotate handle, multi-select
- **Delete & Reset**: Remove selected elements or clear entire design
- **Export Design**: Download high-quality PNG of your design (2x resolution)
- **Professional Output**: Print-ready designs that match what customers see

### 📱 Direct Contact System
- **WhatsApp Integration**: Customers click to send design details directly to your WhatsApp
- **Email Contact**: Direct email link in navbar
- **Phone Contact**: Click-to-call functionality
- **Design Specifications**: Automatically includes color and view in contact message
- **No Registration Required**: Customers can design and contact immediately

### 🎨 Design & UX
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Animations**: Page transitions and hover effects
- **Modern UI**: Clean, gradient-based design system
- **Loading States**: Skeleton screens and spinners

## 🚀 Tech Stack

### Frontend & Complete Stack
- **Framework**: Next.js 14 (App Router) - No backend needed!
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Canvas**: Fabric.js - Professional 2D canvas library for design work
- **Animations**: Framer Motion
- **State Management**: Zustand (for design state only)
- **Icons**: Lucide React
- **Contact**: Direct WhatsApp/Email/Phone links

### Deployment
- **Hosting**: Vercel (free tier) - One-click deployment
- **No Database**: All design state is client-side
- **No Auth**: No login required
- **No Payments**: Direct customer contact

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Your contact details (WhatsApp, Email, Phone)

### Step 1: Install Dependencies

```bash
# Navigate to project directory
cd web

# Install dependencies
npm install
```

### Step 2: Configure Your Contact Details

Edit `src/lib/config.ts` and update with your information:

```typescript
export const contactConfig = {
  whatsappNumber: 'YOUR_WHATSAPP_NUMBER', // e.g., '1234567890'
  email: 'your-email@domain.com',
  phoneNumber: '+YOUR_PHONE_NUMBER',
  businessName: 'Your Business Name',
};
```

### Step 3: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**That's it!** No database setup, no API keys, no complicated configuration. Just update your contact details and you're ready to go!

### 📁 Project Structure

```
web/
├── src/
│   ├── app/
│   │   ├── designer/          # T-shirt designer page (Fabric.js)
│   │   ├── page.tsx           # Home page with product showcase
│   │   ├── layout.tsx         # App layout with navbar
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── Navbar.tsx         # Navigation with Products link
│   │   └── TShirtCanvas.tsx   # Fabric.js 2D canvas component
│   ├── lib/
│   │   └── config.ts          # Contact & products config ⚙️ EDIT THIS
│   ├── store/
│   │   └── designStore.ts     # Design state management
│   └── types/
│       └── index.ts           # TypeScript types
├── public/                    # Static assets
├── FABRIC_GUIDE.md           # Complete Fabric.js designer guide
└── package.json               # Dependencies
```

**Key Files to Customize:**
- `src/lib/config.ts` - Your contact details (WhatsApp, Email, Phone)

## 🎯 Key Features Implementation

### Fabric.js Canvas Design
Uses Fabric.js for professional 2D canvas editing:
- T-shirt visualization with accurate shape
- Interactive object manipulation (drag, resize, rotate)
- Layer management and object selection
- High-quality export (2x resolution PNG)
- Print-ready output suitable for DTG printing

### Design State Management
Zustand store handles:
- T-shirt color selection (8 presets + custom)
- View switching (front/back)
- Layer management (ready for images/text)
- Reset functionality

### Contact Flow
1. Customer designs their T-shirt
2. Chooses color and view preferences
3. Clicks "Contact Owner on WhatsApp"
4. WhatsApp opens with pre-filled message including design details
5. Customer and owner communicate directly
6. Order is processed manually by owner

### WhatsApp Message Template
Automatically includes:
- T-shirt color chosen
- View (front/back)
- Custom greeting message
- Opens WhatsApp with pre-filled text

## 🚢 Deployment

### Deploy to Vercel (Free)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

Vercel will:
- Build your Next.js app
- Deploy to global CDN
- Set up automatic deployments
- Provide HTTPS domain

### Stripe Webhook Setup

After deployment:
1. Go to Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://your-domain.vercel.app/api/webhook`
3. Select events: `checkout.session.completed`
4. Copy webhook secret to environment variables
5. Redeploy

## 📝 To-Do / Enhancements

### MVP Completion
- [ ] Add actual 3D T-shirt GLB model
- [ ] Implement image upload to Supabase Storage
- [ ] Add text layer functionality
- [ ] Implement design texture mapping
- [ ] Complete Supabase authentication
- [ ] Create orders database schema
- [ ] Implement order saving on webhook

### Future Features
- [ ] 3D designer for mugs and caps
- [ ] Design templates and presets
- [ ] Share design links
- [ ] Admin dashboard
- [ ] AI-powered design suggestions
- [ ] User design gallery
- [ ] Bulk ordering for corporate gifts
- [ ] Custom size charts
- [ ] Email notifications
- [ ] PWA support with offline mode
- [ ] Multiple T-shirt views (front/back/sleeves)

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type checking
npx tsc --noEmit
```

## 🤝 Contributing

Contributions are welcome! Areas for improvement:
- Add missing 3D T-shirt model
- Enhance texture mapping
- Improve mobile responsiveness
- Add more design tools
- Write tests

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🆘 Support

Having issues? Check:
- Environment variables are set correctly
- Supabase project is active
- Stripe is in test mode
- Node.js version is 18+

## 🙏 Acknowledgments

- Next.js team for amazing framework
- Three.js and React Three Fiber communities
- Stripe for excellent payment APIs
- Supabase for free backend services
- Vercel for free hosting

---

Built with ❤️ using modern web technologies. All services used have generous free tiers!

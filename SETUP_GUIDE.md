# 🚀 Quick Setup Guide for ShirtCraft

This guide will help you get the app running in 5 minutes!

## Step 1: Environment Variables (2 minutes)

1. **Create `.env.local` file** in the `web` folder:
```bash
copy env-template.txt .env.local
```

2. **For now, use these placeholder values** (the app will run without external services):
```env
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder_key
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
STRIPE_SECRET_KEY=sk_test_placeholder
STRIPE_WEBHOOK_SECRET=whsec_placeholder
```

## Step 2: Run the App (1 minute)

```bash
# Make sure you're in the web directory
cd web

# Start the development server
npm run dev
```

The app will open at: http://localhost:3000

## Step 3: Explore the App

### Pages to Try:
- **Home** (`/`) - Animated landing page with 3D T-shirt
- **Designer** (`/designer`) - Interactive design tool
- **Cart** (`/cart`) - Shopping cart (will be empty initially)
- **Auth** (`/auth`) - Login/signup page
- **Orders** (`/orders`) - Order history

### What Works Now:
✅ Home page with 3D spinning T-shirt  
✅ Designer page with color picker  
✅ Cart management (add/remove items)  
✅ Beautiful animations and UI  
✅ Responsive design  
✅ Navigation between pages  

### What Needs Setup (Optional):
⏳ Supabase authentication (needs real API keys)  
⏳ Stripe payments (needs real API keys)  
⏳ Image uploads (needs Supabase Storage)  
⏳ Database for orders (needs Supabase setup)  

## Step 4: Add Real Services (Optional)

### A. Setup Supabase (Free - 5 minutes)

1. Go to https://supabase.com and sign up
2. Create a new project (choose any name)
3. Wait 2 minutes for project to initialize
4. Go to Settings > API
5. Copy these values to `.env.local`:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Anon/Public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**Create Orders Table:**
```sql
create table orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users,
  items jsonb not null,
  total_amount decimal(10,2) not null,
  status text not null default 'pending',
  stripe_session_id text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
```

### B. Setup Stripe (Free Test Mode - 5 minutes)

1. Go to https://stripe.com and sign up
2. Stay in TEST mode (top right toggle)
3. Go to Developers > API keys
4. Copy these values to `.env.local`:
   - Publishable key → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - Secret key → `STRIPE_SECRET_KEY`

**Test the payment:**
- Use card: `4242 4242 4242 4242`
- Any future expiry and CVC

### C. Setup Webhook (After deployment)

1. In Stripe Dashboard, go to Developers > Webhooks
2. Add endpoint: `https://your-app.vercel.app/api/webhook`
3. Select event: `checkout.session.completed`
4. Copy webhook secret → `STRIPE_WEBHOOK_SECRET`

## Common Issues

### Issue: PowerShell blocks npm commands
**Solution:** Use `cmd /c` prefix:
```bash
cmd /c "npm run dev"
```

### Issue: Port 3000 already in use
**Solution:** Kill the process or use different port:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Or change port
$env:PORT=3001; npm run dev
```

### Issue: Module not found errors
**Solution:** Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: 3D canvas not rendering
**Solution:** 
- Make sure you're using a modern browser (Chrome, Edge, Firefox)
- Check browser console for WebGL errors
- GPU acceleration must be enabled

## Development Workflow

1. **Edit Files**: Changes auto-reload (Fast Refresh)
2. **Check Console**: Browser DevTools (F12) for errors
3. **Check Terminal**: Server logs and build errors
4. **Test Features**: Navigate through all pages
5. **Commit Often**: Use Git for version control

## Next Steps

### Enhance the 3D Model
Replace the placeholder box with a real T-shirt:
1. Download a free T-shirt GLB model from Sketchfab or Poly Pizza
2. Add to `public/models/shirt.glb`
3. Update `TShirt3D.tsx` to use `useGLTF` hook

### Implement Image Upload
```typescript
// In Designer page
const handleImageUpload = async (file: File) => {
  const { data, error } = await supabase.storage
    .from('designs')
    .upload(`${userId}/${Date.now()}_${file.name}`, file);
  
  if (data) {
    addLayer({
      id: generateId(),
      type: 'image',
      content: data.path,
      position: { x: 0, y: 0 },
      scale: 1,
      rotation: 0,
    });
  }
};
```

### Add Authentication
```typescript
// In auth page
const { data, error } = await supabase.auth.signUp({
  email,
  password,
});
```

## Deployment Checklist

- [ ] All environment variables set in Vercel
- [ ] Supabase project is active
- [ ] Stripe webhook configured
- [ ] Database tables created
- [ ] Test payment flow end-to-end
- [ ] Check mobile responsiveness
- [ ] Review console for errors

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Stripe Docs**: https://stripe.com/docs
- **React Three Fiber**: https://docs.pmnd.rs/react-three-fiber
- **Tailwind CSS**: https://tailwindcss.com/docs

## Support

- Check README.md for full documentation
- Review env-template.txt for required variables
- Look at code comments for implementation hints

---

Happy coding! 🚀 If you encounter issues, check the console and terminal for error messages.

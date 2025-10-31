# 🎁 Multi-Product Support Guide

## What's New?

Your website now supports **multiple products** beyond just T-shirts:
- 👕 **T-Shirts** - Custom apparel printing
- ☕ **Mugs** - Personalized coffee mugs
- 🧢 **Caps** - Custom caps and hats
- 🎁 **Custom Gifts** - Any personalized items

## Where to Find It

### 1. Home Page
- **Products Section**: Showcases all 4 product types with icons
- **Updated Hero**: "Custom Printing for Everything"
- **Design Now Buttons**: Each product card links to designer

### 2. Designer Page
- **Product Tab**: New first tab to select product type
- **Product Selector**: Grid layout with icons (👕☕🧢🎁)
- **Selected Product**: Highlighted with blue border and ring

### 3. Contact Message
WhatsApp message now includes:
```
Hello! I'd like to order a custom [Product Name]...
Product: T-Shirts / Mugs / Caps / Custom Gifts
Color: #ffffff
```

## How Customers Use It

1. **Visit Website** → See all products on home page
2. **Click "Designer"** → Go to designer tool
3. **Select Product** → Click Product tab, choose what to customize
4. **Design** → Add images, text, choose colors
5. **Contact** → WhatsApp with product type included

## Customization

### Adding More Products

Edit `src/lib/config.ts`:

```typescript
products: [
  { id: 'tshirt', name: 'T-Shirts', icon: '👕' },
  { id: 'mug', name: 'Mugs', icon: '☕' },
  { id: 'cap', name: 'Caps', icon: '🧢' },
  { id: 'gift', name: 'Custom Gifts', icon: '🎁' },
  { id: 'hoodie', name: 'Hoodies', icon: '🧥' }, // ADD NEW
],
```

### Changing Product Descriptions

Edit `src/app/page.tsx` in the products section:

```typescript
<p className="text-gray-600 mb-4">
  {product.id === 'tshirt' && 'Custom T-shirt printing with your designs'}
  {product.id === 'mug' && 'Personalized coffee mugs for gifts or business'}
  {product.id === 'cap' && 'Custom caps and hats with your logo'}
  {product.id === 'gift' && 'Unique personalized gifts for any occasion'}
  {product.id === 'hoodie' && 'Your new product description'} // ADD NEW
</p>
```

### Changing Business Name

Edit `src/lib/config.ts`:

```typescript
businessName: 'PrintCraft',        // Change this
tagline: 'Custom Printing & Personalized Gifts',  // And this
```

## Product-Specific Pricing

When customers contact you via WhatsApp, you can charge different prices:

- **T-Shirts**: $15-35 (depending on design complexity)
- **Mugs**: $10-20 per mug
- **Caps**: $15-25 per cap
- **Custom Gifts**: Quote based on item

## Marketing Ideas

### Social Media Posts
```
🎨 Now Offering:
👕 Custom T-Shirts
☕ Personalized Mugs
🧢 Custom Caps
🎁 Unique Gifts

Design online → Order instantly!
Visit: [your-website.com]
```

### Instagram Story
```
Slide 1: "We Print More Than Just T-Shirts! 🎉"
Slide 2: Show T-shirt icon "Custom T-Shirts 👕"
Slide 3: Show mug icon "Personalized Mugs ☕"
Slide 4: Show cap icon "Custom Caps 🧢"
Slide 5: Show gift icon "Unique Gifts 🎁"
Slide 6: "Design Yours Now! Link in Bio"
```

### Bundle Offers
- "Shirt + Mug Combo": $40 (Save $5)
- "Corporate Pack": 10 shirts + 10 mugs
- "Gift Set": Cap + Mug personalized

## Technical Details

### Product State Management

Located in `src/store/designStore.ts`:

```typescript
interface DesignState {
  product: ProductType;        // Current product
  productColor: string;        // Product color
  setProduct: (product) => void;
  // ... other methods
}
```

### Product Types

```typescript
type ProductType = 'tshirt' | 'mug' | 'cap' | 'gift';
```

### Canvas Display

Currently, all products use the same T-shirt canvas. You can:
1. Keep it simple (current approach)
2. Create different canvas templates for each product
3. Show product-specific mockups

## Future Enhancements

### Easy Additions
- [ ] Product-specific canvas shapes (mug outline, cap shape)
- [ ] Different design areas per product
- [ ] Product templates library
- [ ] Size options per product
- [ ] Quantity discounts

### Medium Additions
- [ ] Photo mockups (person wearing shirt, holding mug)
- [ ] Product variations (long sleeve, polo, etc.)
- [ ] Multiple views per product
- [ ] Product comparison tool

### Advanced
- [ ] 3D product visualization
- [ ] AR try-on (for caps, shirts)
- [ ] Product bundles/packages
- [ ] Inventory management

## Customer FAQ Template

**Q: What products can you customize?**
A: We print on T-Shirts, Mugs, Caps, and various custom gifts!

**Q: Can I order different products with the same design?**
A: Absolutely! Design once, apply to multiple products.

**Q: What's the minimum order quantity?**
A: Just 1 piece! No minimum required.

**Q: How long does production take?**
A: T-Shirts: 2-3 days, Mugs: 3-4 days, Caps: 3-5 days, Custom Gifts: varies

**Q: Do you offer bulk discounts?**
A: Yes! Contact us for orders of 10+ items.

## WhatsApp Response Templates

### T-Shirt Order
```
Thanks for your T-shirt design! 

Pricing:
- 1-5 pieces: $25 each
- 6-10 pieces: $22 each
- 11+ pieces: $20 each

Sizes: S, M, L, XL, XXL
Delivery: 2-3 days

Interested? Let me know the size and quantity!
```

### Mug Order
```
Love your mug design! 

Pricing:
- 1-5 mugs: $15 each
- 6+ mugs: $12 each

Type: Ceramic, 11oz
Delivery: 3-4 days

How many would you like?
```

### Cap Order
```
Great cap design! 

Pricing:
- 1-5 caps: $20 each
- 6+ caps: $18 each

Type: Adjustable snapback
Delivery: 3-5 days

Ready to order?
```

## Success Tips

1. **Show Examples**: Take photos of finished products, post on Instagram
2. **Offer Bundles**: "Wedding Package" - shirts + mugs for bridal party
3. **Corporate Clients**: Target companies for branded merchandise
4. **Seasonal Products**: Holiday mugs, summer caps, etc.
5. **Gift Occasions**: Mother's Day, Father's Day, birthdays

## Technical Support

### Product Not Showing
- Check `src/lib/config.ts` products array
- Verify icon emoji renders correctly
- Clear browser cache

### Designer Issues
- Product selector is first tab (leftmost)
- Selected product shows blue highlight
- Color picker works for all products

### Contact Message Issues
- Product name included in message
- Falls back to "product" if not found
- Edit template in `src/lib/config.ts`

---

**Version**: Multi-Product 1.0  
**Products**: T-Shirts, Mugs, Caps, Custom Gifts  
**Status**: ✅ Production Ready  
**Updated**: October 31, 2025

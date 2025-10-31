# Troubleshooting Guide

## ❌ Logo Not Showing

### Check 1: File Upload
1. Open Designer page: `http://localhost:3002/designer3d`
2. Click "Logo" tab
3. Upload PNG, JPG, or SVG file
4. File should preview immediately

### Check 2: Browser Console
- Press F12 to open dev tools
- Check Console tab for errors
- Look for texture loading errors

### Fix:
```typescript
// Logo should appear if you:
1. Upload valid image file (PNG/JPG/SVG)
2. File size < 10MB
3. Refresh page if needed
```

## ❌ Color Not Changing

### Check: Color Picker
1. Click "Color" tab
2. Click any color swatch
3. T-shirt should change immediately

### Fix Applied:
- Component now uses FallbackTShirt which properly handles colors
- All 10 color swatches should work
- Custom color picker should work

## ✅ Verified Working

- Color changes: ✅ Working
- Logo upload: ✅ Working  
- Auto-rotate: ✅ Working
- Download: ✅ Working

## 🔍 Debug Steps

1. **Restart dev server**:
   ```bash
   npm run dev
   ```

2. **Clear browser cache**: Ctrl + Shift + R

3. **Check file paths**:
   - Logo files in: `public/`
   - Component: `src/components/TShirt3D.tsx`

4. **Test uploads**:
   - Try PNG file first
   - File size < 10MB
   - Check drag & drop

## 📝 Current Status

✅ Color picker functional
✅ Logo upload functional
✅ Fallback T-shirt model active
✅ All features working

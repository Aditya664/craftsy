# ✨ Fabric.js T-Shirt Designer Guide

## What Changed?

Replaced the 3D Three.js visualization with **Fabric.js** - a powerful HTML5 canvas library that provides a much better user experience for T-shirt design.

## Why Fabric.js?

✅ **Better for Design Work**: Drag, resize, rotate text and images intuitively  
✅ **Easier to Use**: No complex 3D controls, just click and drag  
✅ **Real Print-Ready Output**: Export exactly what customers see as PNG  
✅ **Better Performance**: Lighter and faster than 3D rendering  
✅ **Industry Standard**: Most online T-shirt designers use 2D canvas  

## Features Now Working

### 🎨 Canvas Features
- **T-shirt Preview**: Visual T-shirt shape drawn on canvas
- **Design Area**: Dashed rectangle shows where designs should go
- **Drag & Drop**: Click and drag any element to move it
- **Resize**: Drag corners to resize images and text
- **Rotate**: Rotate elements by dragging the rotation handle
- **Multi-Select**: Select multiple elements (hold Shift)

### 📝 Text Features
- Add custom text to the T-shirt
- Change font size (12-72px)
- Change text color (color picker)
- Drag text anywhere on the canvas
- Resize and rotate text
- Font: Arial (can be expanded)

### 🖼️ Image Features
- Upload PNG, JPG, or SVG images
- Automatically scales to fit design area
- Drag to reposition
- Resize by dragging corners
- Rotate images
- Delete selected image

### 🎨 Color Features
- 8 preset T-shirt colors
- Custom color picker
- Instant color update on canvas

### 🛠️ Controls
- **Delete Button**: Remove selected element
- **Reset Button**: Clear all designs (keeps T-shirt)
- **Download Button**: Export design as PNG image

## How to Use

### Adding Text
1. Click "Text" tab
2. Type your text
3. Adjust font size with slider
4. Pick text color
5. Click "Add Text"
6. Drag text to position it
7. Resize/rotate as needed

### Adding Images
1. Click "Upload" tab
2. Click upload area or drag image
3. Image appears on canvas
4. Drag to position
5. Resize by dragging corners
6. Rotate using rotation handle (top-center)

### Changing T-Shirt Color
1. Click "Color" tab
2. Click a preset color OR
3. Use custom color picker
4. T-shirt updates instantly

### Downloading Design
1. Design your T-shirt
2. Click download icon (toolbar)
3. PNG file downloads automatically
4. Send this to print shop!

### Contacting Owner
1. Complete your design
2. Click "Contact Owner on WhatsApp"
3. WhatsApp opens with design details
4. Chat with owner about printing

## Canvas Controls

### Mouse/Touch Controls
- **Click**: Select element
- **Drag**: Move element
- **Drag Corners**: Resize
- **Drag Top Handle**: Rotate
- **Shift + Click**: Multi-select
- **Delete/Backspace**: Delete selected

### Keyboard Shortcuts
- `Delete` / `Backspace`: Delete selected element
- `Ctrl/Cmd + Z`: Undo (if implemented)
- `Escape`: Deselect all

## Technical Details

### Canvas Size
- Canvas: 600x700 pixels
- T-shirt body: 200x280 pixels
- Design area: 140x180 pixels
- Export: 2x resolution (1200x1400px)

### Supported Formats
- **Upload**: PNG, JPG, JPEG, SVG, GIF
- **Download**: PNG (high quality, transparent background option)

### Element Positioning
- Images start at: (250, 300)
- Text starts at: (250, 350)
- Design area: (230, 260) to (370, 440)

## Customization Options

### Add More Fonts
Edit `src/app/designer/page.tsx`:
```typescript
const text = new fabric.Text(textInput, {
  fontFamily: 'Arial', // Change to 'Helvetica', 'Times New Roman', etc.
});
```

### Change T-Shirt Shape
Edit `src/components/TShirtCanvas.tsx` in the `createTShirt` function to modify dimensions or add details.

### Add More Colors
Edit `src/app/designer/page.tsx`:
```typescript
const colors = [
  { name: 'Navy', value: '#1E3A8A' }, // Add new color
  // ... existing colors
];
```

### Adjust Design Area
Edit `src/components/TShirtCanvas.tsx`:
```typescript
const designArea = new fabric.Rect({
  left: 230,    // Change position
  top: 260,
  width: 140,   // Change size
  height: 180,
});
```

## Tips for Best Results

1. **Keep Designs Centered**: Use the design area guide
2. **High-Res Images**: Upload at least 300 DPI for print quality
3. **Contrasting Colors**: Dark text on light shirts, light text on dark shirts
4. **Test Download**: Download and review before sending to owner
5. **Screenshot Backup**: Take a screenshot as backup before resetting

## Troubleshooting

### Image Won't Upload
- Check file size (max 10MB)
- Try PNG or JPG format
- Refresh page and try again

### Can't Select Element
- Click directly on the element
- Make sure you're not in "add mode"
- Try clicking toolbar reset

### Download Not Working
- Check browser popup blocker
- Try right-click > Save As
- Use screenshot as alternative

### T-Shirt Color Not Changing
- Make sure you're in "Color" tab
- Try clicking custom color picker
- Refresh if needed

## Next Steps / Enhancements

### Easy Additions
- [ ] More font options dropdown
- [ ] Bold/italic text styles
- [ ] Text shadows and outlines
- [ ] Image filters (grayscale, sepia)
- [ ] Undo/redo functionality
- [ ] Save design to browser (localStorage)
- [ ] Load saved designs

### Advanced Features
- [ ] Design templates library
- [ ] Clipart/graphics library
- [ ] Text effects (curved, arched)
- [ ] Multiple T-shirt views (front/back)
- [ ] Mockup preview (person wearing shirt)
- [ ] Direct-to-print API integration

## For Developers

### Key Files
- `src/components/TShirtCanvas.tsx` - Canvas component
- `src/app/designer/page.tsx` - Designer page with controls
- `src/store/designStore.ts` - State management

### Adding New Features
Example: Add a "Duplicate" button
```typescript
const handleDuplicate = () => {
  const active = canvasRef.current?.getActiveObject();
  if (!active) return;
  
  active.clone((cloned: fabric.Object) => {
    cloned.set({
      left: active.left! + 20,
      top: active.top! + 20,
    });
    canvasRef.current?.add(cloned);
  });
};
```

### Canvas Events
```typescript
canvas.on('object:modified', () => {
  // Save to history for undo
});

canvas.on('selection:created', (e) => {
  // Show element properties
});
```

## Resources

- **Fabric.js Docs**: http://fabricjs.com/docs/
- **Examples**: http://fabricjs.com/demos/
- **Canvas API**: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

---

**Built with Fabric.js** - A powerful and simple Javascript HTML5 canvas library.

For support or questions, check the README.md or contact the development team.

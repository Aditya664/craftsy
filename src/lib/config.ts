// Configuration file for contact details
// Update these with your actual contact information

export const contactConfig = {
  // WhatsApp number (international format without + or spaces)
  // Example: 1234567890 for +1 (234) 567-890
  whatsappNumber: '919876543210', // Replace with your WhatsApp number (91 + 10 digits)
  
  // Email address for inquiries
  email: 'orders@printcraft.in',
  
  // Phone number with country code
  phoneNumber: '+91 98765 43210',
  
  // Business name
  businessName: 'Craftsy',
  
  // Business tagline
  tagline: 'Premium Custom Printing | India',
  
  // Social media links (optional)
  socialMedia: {
    instagram: 'https://instagram.com/printcraft',
    facebook: 'https://facebook.com/printcraft',
    twitter: 'https://twitter.com/printcraft',
  },
  
  // Products offered
  products: [
    { id: 'tshirt', name: 'T-Shirts', icon: '👕' },
    { id: 'mug', name: 'Mugs', icon: '☕' },
    { id: 'cap', name: 'Caps', icon: '🧢' },
    { id: 'gift', name: 'Custom Gifts', icon: '🎁' },
  ],
  
  // WhatsApp message template
  getOrderMessage: (designDetails: { product: string; color: string; view?: string }) => {
    return `Hello! I'd like to order a custom ${designDetails.product} with these specifications:

Product: ${designDetails.product}
Color: ${designDetails.color}
${designDetails.view ? `View: ${designDetails.view}` : ''}

I'm interested in this design. Can you help me with pricing and delivery?`;
  },
};

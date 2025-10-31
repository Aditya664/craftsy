'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDesignStore } from '@/store/designStore';
import { contactConfig } from '@/lib/config';
import Scene3D from '@/components/Scene3D';
import { 
  Upload, 
  Type, 
  RotateCcw, 
  Download, 
  MessageCircle,
  Palette as PaletteIcon,
  Trash2,
  Image as ImageIcon,
  Play,
  Pause,
  Camera,
  Share2,
  X,
  Check,
  ImagePlus,
  Plus,
  ChevronDown,
  AlignLeft,
  AlignCenter,
  AlignRight,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

export default function Designer3D() {
  const { shirtColor, setShirtColor } = useDesignStore();
  const [activeTab, setActiveTab] = useState<'upload' | 'text' | 'color'>('color');
  const [logoTexture, setLogoTexture] = useState<string>('');
  const [autoRotate, setAutoRotate] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Color categories with more vibrant options
  const colorCategories = [
    {
      name: 'Popular',
      colors: [
        { name: 'Classic Black', value: '#1a1a1a' },
        { name: 'Pure White', value: '#ffffff' },
        { name: 'Navy Blue', value: '#1e3a8a' },
        { name: 'Charcoal', value: '#2d3748' },
      ]
    },
    {
      name: 'Vibrant',
      colors: [
        { name: 'Royal Blue', value: '#2563eb' },
        { name: 'Ruby Red', value: '#dc2626' },
        { name: 'Emerald', value: '#059669' },
        { name: 'Violet', value: '#7c3aed' },
      ]
    },
    {
      name: 'Pastel',
      colors: [
        { name: 'Baby Blue', value: '#93c5fd' },
        { name: 'Lavender', value: '#c4b5fd' },
        { name: 'Mint', value: '#6ee7b7' },
        { name: 'Peach', value: '#fda4af' },
      ]
    }
  ];

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleColorChange = (newColor: string) => {
    setShirtColor(newColor);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/svg+xml'];
    if (!validTypes.some(type => file.type.includes(type.split('/')[1]))) {
      alert('Please upload a valid image file (JPG, PNG, SVG)');
      return;
    }
    
    // Validate file size (10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      alert(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setLogoTexture(result);
      setImagePreview(result);
      setActiveTab('upload');
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setLogoTexture('');
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      processFile(file);
    }
  };

  const handleRemoveLogo = () => {
    setLogoTexture('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      // Give a moment for the canvas to render
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const canvas = document.querySelector('canvas');
      if (canvas) {
        const dataURL = canvas.toDataURL('image/png', 1.0);
        const link = document.createElement('a');
        link.download = `custom-tshirt-${Date.now()}.png`;
        link.href = dataURL;
        link.click();
      }
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleContactOwner = () => {
    const message = contactConfig.getOrderMessage({ 
      product: 'T-Shirt', 
      color: shirtColor, 
      view: 'front' 
    });
    const whatsappUrl = `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Design Tools */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold mb-6">3D Designer</h2>

              {/* Tab Navigation */}
              <div className="flex space-x-2 mb-6">
                {[
                  { id: 'color', label: 'Color', icon: PaletteIcon },
                  { id: 'upload', label: 'Logo', icon: Upload },
                  { id: 'text', label: 'Text', icon: Type },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="space-y-4">
                {activeTab === 'color' && (
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-medium text-gray-700 mb-2">Current Color</p>
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-16 h-16 rounded-xl border-2 border-white shadow-lg"
                          style={{ backgroundColor: shirtColor }}
                        />
                        <div>
                          <p className="text-xs text-gray-500">HEX</p>
                          <p className="font-mono font-bold text-gray-900">{shirtColor.toUpperCase()}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-3">
                        Popular Colors
                      </p>
                      <div className="grid grid-cols-5 gap-2">
                        {colorCategories.map((category) => (
                          <div key={category.name} className="mb-6">
                            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                              {category.name}
                            </h4>
                            <div className="grid grid-cols-4 gap-3">
                              {category.colors.map((color) => (
                                <motion.button
                                  key={color.value}
                                  whileHover={{ scale: 1.15 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleColorChange(color.value)}
                                  className={`relative group rounded-md overflow-hidden h-12 transition-all transform hover:scale-105 ${shirtColor === color.value ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`}
                                  style={{ backgroundColor: color.value }}
                                  aria-label={color.name}
                                  title={color.name}
                                >
                                  {shirtColor === color.value && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                      <Check className="w-5 h-5 text-white" />
                                    </div>
                                  )}
                                </motion.button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Custom Color Picker
                      </label>
                      <div className="relative">
                        <input
                          type="color"
                          value={shirtColor}
                          onChange={(e) => setShirtColor(e.target.value)}
                          className="w-full h-14 rounded-xl cursor-pointer border-2 border-gray-200 hover:border-blue-600 transition-colors"
                        />
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          Click to pick any color
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'upload' && (
                  <div className="space-y-4">
                    {!logoTexture ? (
                      <label 
                        className="block"
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                      >
                        <div className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
                          isDragging 
                            ? 'border-blue-600 bg-blue-50 scale-105' 
                            : 'border-gray-300 hover:border-blue-600 hover:bg-blue-50'
                        }`}>
                          <motion.div
                            animate={{ y: isDragging ? -10 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Upload className="w-16 h-16 mx-auto mb-4 text-blue-600" />
                            <p className="text-lg font-semibold text-gray-900 mb-2">
                              {isDragging ? 'Drop your logo here' : 'Upload Logo'}
                            </p>
                            <p className="text-sm text-gray-600 mb-1">
                              Drag & drop or click to browse
                            </p>
                            <p className="text-xs text-gray-400">PNG, JPG, SVG • Max 10MB</p>
                          </motion.div>
                          <input
                            ref={fileInputRef}
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                          />
                        </div>
                      </label>
                    ) : (
                      <div className="space-y-3">
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                          <p className="text-sm font-medium text-gray-700 mb-3">Logo Preview</p>
                          <div className="bg-white rounded-lg p-4 shadow-inner">
                            <img 
                              src={logoTexture} 
                              alt="Logo preview" 
                              className="w-full h-40 object-contain"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className="py-3 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors flex items-center justify-center space-x-2"
                          >
                            <Upload className="w-4 h-4" />
                            <span>Change</span>
                          </button>
                          <button
                            onClick={handleRemoveLogo}
                            className="py-3 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center space-x-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Remove</span>
                          </button>
                        </div>
                        
                        <input
                          ref={fileInputRef}
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'text' && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Add Text</h3>
                    <div className="bg-white rounded-lg p-4 shadow-inner">
                      <input 
                        type="text" 
                        placeholder="Enter your text" 
                        className="w-full h-10 rounded-lg border border-gray-200 p-2 text-gray-600"
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* View Controls */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold mb-4">View Controls</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setAutoRotate(!autoRotate)}
                  className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${
                    autoRotate
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {autoRotate ? (
                    <><Pause className="w-4 h-4" /><span>Stop Rotation</span></>
                  ) : (
                    <><Play className="w-4 h-4" /><span>Auto Rotate</span></>
                  )}
                </button>
                <p className="text-xs text-gray-500 text-center">
                  Drag to rotate • Scroll to zoom
                </p>
              </div>
            </motion.div>
          </div>

          {/* Center - 3D Canvas */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              {/* Toolbar */}
              <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">3D T-Shirt Designer</h3>
                  <p className="text-sm text-gray-500">Rotate, zoom, and view your design in 3D</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
                    title="Download Design"
                  >
                    {isDownloading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <Camera className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline">Capture</span>
                  </motion.button>
                </div>
              </div>

              {/* 3D Canvas */}
              <div className="relative h-[600px] bg-black">
                <Scene3D 
                  shirtColor={shirtColor}
                  logoTexture={logoTexture}
                  autoRotate={autoRotate}
                  enableControls={true}
                />
                
                {/* Color Swatches Overlay - Like Reference */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="flex items-center space-x-4 bg-black/60 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
                    {colorCategories.map((category) => (
                      <div key={category.name} className="mb-6">
                        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                          {category.name}
                        </h4>
                        <div className="grid grid-cols-4 gap-3">
                          {category.colors.map((color) => (
                            <motion.button
                              key={color.value}
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setShirtColor(color.value)}
                              className={`relative group rounded-md overflow-hidden h-12 transition-all transform hover:scale-105 ${shirtColor === color.value ? 'ring-2 ring-offset-2 ring-blue-500' : ''}`}
                              style={{ backgroundColor: color.value }}
                              aria-label={color.name}
                              title={color.name}
                            >
                              {shirtColor === color.value && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                  <Check className="w-5 h-5 text-white" />
                                </div>
                              )}
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-2 gap-4"
            >
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <Download className="w-5 h-5" />
                <span>{isDownloading ? 'Downloading...' : 'Download Design'}</span>
              </button>
              
              <button
                onClick={handleContactOwner}
                className="py-4 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Order via WhatsApp</span>
              </button>
            </motion.div>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-blue-50 rounded-xl p-6"
            >
              <h4 className="font-semibold text-blue-900 mb-3">How to use:</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex items-start space-x-2">
                  <span className="font-bold">1.</span>
                  <span>Choose your T-shirt color from the color palette</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="font-bold">2.</span>
                  <span>Upload your logo or design (optional)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="font-bold">3.</span>
                  <span>Rotate and zoom to view your design from all angles</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="font-bold">4.</span>
                  <span>Click "Contact Owner" to place your order via WhatsApp</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

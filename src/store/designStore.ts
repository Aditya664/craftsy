import { create } from 'zustand';
import { DesignLayer } from '@/types';

type ProductType = 'tshirt' | 'mug' | 'cap' | 'gift';

interface DesignState {
  product: ProductType;
  productColor: string;
  layers: DesignLayer[];
  selectedLayerId: string | null;
  view: 'front' | 'back';
  
  // Actions
  setProduct: (product: ProductType) => void;
  setProductColor: (color: string) => void;
  addLayer: (layer: DesignLayer) => void;
  updateLayer: (id: string, updates: Partial<DesignLayer>) => void;
  removeLayer: (id: string) => void;
  setSelectedLayer: (id: string | null) => void;
  setView: (view: 'front' | 'back') => void;
  resetDesign: () => void;
  
  // Backwards compatibility
  shirtColor: string;
  setShirtColor: (color: string) => void;
}

const initialState = {
  product: 'tshirt' as ProductType,
  productColor: '#16a34a', // Green like reference
  shirtColor: '#16a34a', // backwards compatibility
  layers: [],
  selectedLayerId: null,
  view: 'front' as const,
};

export const useDesignStore = create<DesignState>((set) => ({
  ...initialState,
  
  setProduct: (product) => set({ product }),
  
  setProductColor: (color) => set({ productColor: color, shirtColor: color }),
  
  setShirtColor: (color) => set({ shirtColor: color, productColor: color }),
  
  addLayer: (layer) => set((state) => ({
    layers: [...state.layers, layer],
    selectedLayerId: layer.id,
  })),
  
  updateLayer: (id, updates) => set((state) => ({
    layers: state.layers.map((layer) =>
      layer.id === id ? { ...layer, ...updates } : layer
    ),
  })),
  
  removeLayer: (id) => set((state) => ({
    layers: state.layers.filter((layer) => layer.id !== id),
    selectedLayerId: state.selectedLayerId === id ? null : state.selectedLayerId,
  })),
  
  setSelectedLayer: (id) => set({ selectedLayerId: id }),
  
  setView: (view) => set({ view }),
  
  resetDesign: () => set(initialState),
}));

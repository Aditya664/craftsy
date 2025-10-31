'use client';

import { useEffect, useRef } from 'react';
import { fabric } from 'fabric';

interface TShirtCanvasProps {
  color?: string;
  onCanvasReady?: (canvas: fabric.Canvas) => void;
}

export default function TShirtCanvas({ color = '#ffffff', onCanvasReady }: TShirtCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);
  const tshirtGroupRef = useRef<fabric.Group | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Initialize Fabric canvas
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 600,
      height: 700,
      backgroundColor: '#f5f5f5',
      selection: true,
    });

    fabricCanvasRef.current = canvas;

    // Create T-shirt shape
    createTShirt(canvas, color);

    if (onCanvasReady) {
      onCanvasReady(canvas);
    }

    // Cleanup
    return () => {
      canvas.dispose();
    };
  }, []);

  // Update T-shirt color when prop changes
  useEffect(() => {
    if (fabricCanvasRef.current && tshirtGroupRef.current) {
      const items = tshirtGroupRef.current.getObjects();
      items.forEach((item: any) => {
        if (item.fill) {
          item.set('fill', color);
        }
      });
      fabricCanvasRef.current.renderAll();
    }
  }, [color]);

  const createTShirt = (canvas: fabric.Canvas, fillColor: string) => {
    // T-shirt body (main rectangle)
    const body = new fabric.Rect({
      left: 200,
      top: 200,
      width: 200,
      height: 280,
      fill: fillColor,
      stroke: '#333',
      strokeWidth: 2,
      selectable: false,
      evented: false,
    });

    // Neck opening
    const neck = new fabric.Ellipse({
      left: 280,
      top: 195,
      rx: 20,
      ry: 15,
      fill: '#f5f5f5',
      stroke: '#333',
      strokeWidth: 2,
      selectable: false,
      evented: false,
    });

    // Left sleeve
    const leftSleeve = new fabric.Rect({
      left: 150,
      top: 220,
      width: 55,
      height: 80,
      fill: fillColor,
      stroke: '#333',
      strokeWidth: 2,
      angle: -15,
      selectable: false,
      evented: false,
    });

    // Right sleeve
    const rightSleeve = new fabric.Rect({
      left: 395,
      top: 220,
      width: 55,
      height: 80,
      fill: fillColor,
      stroke: '#333',
      strokeWidth: 2,
      angle: 15,
      selectable: false,
      evented: false,
    });

    // Design area indicator (dashed rectangle where users can add designs)
    const designArea = new fabric.Rect({
      left: 230,
      top: 260,
      width: 140,
      height: 180,
      fill: 'transparent',
      stroke: '#999',
      strokeWidth: 1,
      strokeDashArray: [5, 5],
      selectable: false,
      evented: false,
      opacity: 0.5,
    });

    // Add text label
    const label = new fabric.Text('Design Area', {
      left: 260,
      top: 240,
      fontSize: 12,
      fill: '#999',
      selectable: false,
      evented: false,
    });

    // Group all T-shirt parts (except design area which should stay in background)
    const tshirtGroup = new fabric.Group([leftSleeve, rightSleeve, body, neck], {
      selectable: false,
      evented: false,
    });

    tshirtGroupRef.current = tshirtGroup;

    // Add to canvas (order matters - background items first)
    canvas.add(tshirtGroup);
    canvas.add(designArea);
    canvas.add(label);
    canvas.sendToBack(tshirtGroup);
    canvas.sendToBack(designArea);
    canvas.sendToBack(label);

    canvas.renderAll();
  };

  return (
    <div className="flex items-center justify-center bg-gray-100 rounded-xl p-4">
      <canvas ref={canvasRef} />
    </div>
  );
}

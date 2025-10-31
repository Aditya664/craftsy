'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Designer() {
  const router = useRouter();
  
  useEffect(() => {
    // Redirect to 3D designer
    router.replace('/designer3d');
  }, [router]);
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to 3D Designer...</p>
      </div>
    </div>
  );
}

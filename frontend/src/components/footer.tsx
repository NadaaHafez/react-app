import { createPortal } from 'react-dom';

export function Footer() {
  return createPortal(
    <footer className="bg-white border-t border-gray-200 py-5 px-8 text-center text-sm text-gray-500 mt-auto">
      <p>&copy; 2026 My App. All rights reserved.</p>
    </footer>,
    document.getElementById('footer')!
  );
}

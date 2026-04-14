import { createPortal } from 'react-dom';

export function Header() {
  return createPortal(
    <header className="bg-gray-900 text-white py-5 px-8 text-center">
      <h1 className="text-2xl font-bold m-0">My App</h1>
    </header>,
    document.getElementById('header')!
  );
}

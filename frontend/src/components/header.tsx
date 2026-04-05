import { createPortal } from 'react-dom';

export function Header() {
  return createPortal(
    <header className="header">
      <h1>My App</h1>
    </header>,
    document.getElementById('header')!
  );
}

//Portal lets you render a component into a different DOM element — anywhere else in the HTML.
//createPortal(<YourComponent />, targetDOMElement)

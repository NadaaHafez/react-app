import { createPortal} from 'react-dom'

export function Footer() {
 return createPortal(
   <footer className="footer">
     <p>© 2024 My App. All rights reserved.</p>
   </footer>,
   document.getElementById('footer')!
 );
}

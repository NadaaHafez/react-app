import { Link } from 'react-router-dom';

export function Nav() {
  return (
    <nav className="nav">
      <ul>
        <li><Link to="/">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
      </ul>
    </nav>
  );
}

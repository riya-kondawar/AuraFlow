// src/components/common/Footer.jsx
import { FiGithub, FiLinkedin, FiUser } from 'react-icons/fi';
import { FaHeart } from "react-icons/fa";
import '../../styles/common/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} AuraFlow. All rights reserved.</p>

      <div className="footer-text-links">
        <a href="https://github.com/riya-kondawar/AuraFlow">About</a>
        {/* <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a> */}
      </div>

      <div className="footer-social-links">
        <a href="https://github.com/riya-kondawar" target="_blank" rel="noopener noreferrer">
          <FiGithub className="footer-icon" />
        </a>
        <a href="https://www.linkedin.com/in/riyakondawar/" target="_blank" rel="noopener noreferrer">
          <FiLinkedin className="footer-icon" />
        </a>
        <a href="https://riya-kondawar.vercel.app/" target="_blank" rel="noopener noreferrer">
          <FiUser className="footer-icon" />
        </a>
      </div>
      <div className="name">Built with <FaHeart className='heart' /> by Riya</div>
    </footer>

  );
}

export default Footer;
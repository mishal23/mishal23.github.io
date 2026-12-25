import React from "react"
import { Link } from "gatsby"
import {
  FaLinkedin,
  FaTwitter,
  FaGithub,
  FaEnvelope,
  FaTelegramPlane,
  FaHeart,
} from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="footer">
      Made with <FaHeart color="red" /> by <Link to="/">Mishal Shah</Link>
      <ul className="social">
        <li>
          <a
            href="mailto:shahmishal1998@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
          >
            <FaEnvelope className="social-icons" />
          </a>
        </li>
        <li>
          <a
            href="https://github.com/mishal23"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="social-icons" />
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/mishal23/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="social-icons" />
          </a>
        </li>
        <li>
          <a
            href="https://twitter.com/1998Mishal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <FaTwitter className="social-icons" />
          </a>
        </li>
        <li>
          <a
            href="https://t.me/mishal23"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
          >
            <FaTelegramPlane className="social-icons" />
          </a>
        </li>
      </ul>
    </footer>
  )
}

export default Footer

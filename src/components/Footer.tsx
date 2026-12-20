import brandLogo from '../assets/she-craft-studio-logo.png'
import { Instagram, Youtube, Music2 } from 'lucide-react'

export default function Footer() {
  return <footer className="site-footer"><a className="footer-brand" href="#home" aria-label="SHE Craft Studio home"><img src={brandLogo} alt="SHE Craft Studio" /></a><nav><a href="#home">Home</a><a href="#gifts">Gifts</a><a href="#categories">Categories</a><a href="#gifts">Best Sellers</a><a href="#gifts">New In</a><a href="#about">About Us</a></nav><div className="social-links"><a href="#instagram" aria-label="Instagram"><Instagram /></a><a href="#pinterest" aria-label="Pinterest">℗</a><a href="#tiktok" aria-label="TikTok"><Music2 /></a><a href="#youtube" aria-label="YouTube"><Youtube /></a></div><p>© 2026 SHE Craft Studio. All rights reserved. Made with love.</p></footer>
}
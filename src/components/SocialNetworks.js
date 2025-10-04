import React from 'react';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaSpotify,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
  FaWhatsapp
} from 'react-icons/fa6';

const SocialNetworks = ({ color = 'white' }) => {
  const socialLinks = [
    { href: "https://www.facebook.com/Chequeado/", icon: FaFacebookF, label: "Facebook" },
    { href: "https://www.instagram.com/chequeado", icon: FaInstagram, label: "Instagram" },
    { href: "https://ar.linkedin.com/company/chequeado", icon: FaLinkedinIn, label: "LinkedIn" },
    { href: "https://open.spotify.com/show/5BOvImEbesXgiFNWAttxRm", icon: FaSpotify, label: "Spotify" },
    { href: "https://www.tiktok.com/@chequeado", icon: FaTiktok, label: "TikTok" },
    { href: "https://twitter.com/chequeado", icon: FaXTwitter, label: "Twitter" },
    { href: "https://www.youtube.com/c/Chequeado", icon: FaYoutube, label: "YouTube" },
    { href: "https://chequeado.com/whatsapp", icon: FaWhatsapp, label: "WhatsApp" },
  ];

  const colorClasses = {
    white: 'text-white hover:text-primary',
    black: 'text-muted-foreground hover:text-primary',
  };

  return (
    <div className="flex space-x-3">
      {socialLinks.map(({ href, icon: Icon, label }) => (
        <a 
          key={label}
          href={href} 
          className={`${colorClasses[color]} transition-colors duration-200`}
          rel="me noopener noreferrer"
          target="_blank"
          aria-label={label}
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
    </div>
  );
};

export default SocialNetworks;
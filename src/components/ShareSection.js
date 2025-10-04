import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  FaFacebookF, 
  FaXTwitter, 
  FaWhatsapp,
  FaLinkedinIn,
  FaLink
} from 'react-icons/fa6';

const ShareSection = () => {
  const currentUrl = window.location.href;
  const shareText = "Etiquetas para verificaciones - Una herramienta útil para añadir calificaciones a imágenes";
  const hashtags = "verificacion,factchecking,chequeado";

  const shareButtons = [
    {
      name: 'Facebook',
      icon: FaFacebookF,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    },
    {
      name: 'Twitter',
      icon: FaXTwitter,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}&hashtags=${hashtags}`,
    },
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      url: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + currentUrl)}`,
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedinIn,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
    },
  ];

  const handleShare = (url) => {
    window.open(url, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
  };

  return (
    <div className="container mx-auto py-6 mb-12 px-4 max-w-6xl">
      {/* Separator line */}
      <div className="border-t border-black mb-6"></div>
      
      {/* Share content */}
      <div className="text-center space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-medium text-gray-600">¿Te resultó útil esta aplicación?</h2>
          <p className="text-sm text-gray-500">¡Compartila así ayuda a más personas!</p>
        </div>
        
        {/* Share buttons */}
        <div className="flex flex-wrap justify-center gap-2">
          {shareButtons.map(({ name, icon: Icon, url }) => (
            <Button
              key={name}
              onClick={() => handleShare(url)}
              variant="ghost"
              size="sm"
              className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 px-3 py-2 flex items-center gap-2"
            >
              <Icon className="w-4 h-4" />
            </Button>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default ShareSection;
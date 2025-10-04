import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SocialNetworks from './SocialNetworks';
import Logo from './Logo';

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const credits = [
    { desc:"Producto y desarrollo", people: "Joaquín Saralegui"}
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white p-4 py-8">
      <div className="container mx-auto flex flex-col items-center sm:items-stretch sm:flex-row justify-between max-w-6xl ">
        <div className="flex flex-col items-center sm:items-start mb-6 sm:mb-0">
          <Logo variant="white" className="h-6 w-auto mb-6 mt-1" />
          <SocialNetworks color="white" />
        </div>
        <div className="flex flex-col items-center sm:items-end space-y-2">
          
          <div className="flex flex-col items-center sm:items-end sm:flex-row sm:space-x-4 space-y-8 sm:space-y-0">
            <span className="text-xs order-last sm:order-first">
              Chequeado · Copyright © {currentYear}
            </span>
            <div className="flex flex-col items-center sm:items-end sm:flex-row sm:space-x-4 space-y-0 sm:space-y-0">
              <a 
                href="https://chequeado.com/politica-de-confidencialidad/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs hover:underline"
              >
                Política de Confidencialidad
              </a>
              <span className="text-gray-500 hidden sm:inline">|</span>
              <a 
                href="mailto:info@chequeado.com"
                className="text-xs hover:underline"
              >
                Contacto
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
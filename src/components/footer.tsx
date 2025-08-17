import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter, Wind } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start">
            <Link href="#home" className="flex items-center space-x-2 mb-4">
              <Wind className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">REKIND Vision</span>
            </Link>
            <p className="text-muted-foreground text-center md:text-left text-sm max-w-xs">
              Engineering the future with world-class EPCC services and sustainable industrial solutions.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-headline font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
                <li><Link href="#about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="#services" className="text-muted-foreground hover:text-primary">Services</Link></li>
                <li><Link href="#projects" className="text-muted-foreground hover:text-primary">Projects</Link></li>
                <li><Link href="#careers" className="text-muted-foreground hover:text-primary">Careers</Link></li>
                <li><Link href="#contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div className="text-center md:text-right">
             <h3 className="font-headline font-semibold mb-4">Connect With Us</h3>
            <div className="flex justify-center md:justify-end space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {year} Rekayasa Industri. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

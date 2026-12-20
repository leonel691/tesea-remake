import { Briefcase, ChevronRight, Home, Info, Mail, Newspaper } from 'lucide-react';
export const onglets = [
  { id: 'accueil', label: 'Accueil', href: '/', icon: Home },
  { id: 'apropos', label: 'À propos', icon: Info, iconMore: ChevronRight },
  { id: 'nos_poles', label: 'Nos poles', icon: Briefcase, iconMore: ChevronRight },
  { id: 'actualité', label: 'Actualité', href: '/Actualité', icon: Newspaper },
  { id: 'contact', label: 'Contact', href: '/contact', icon: Mail },
];

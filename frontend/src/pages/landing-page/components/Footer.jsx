import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    product: [
      { label: 'Features', path: '/landing-page' },
      { label: 'How It Works', path: '/landing-page' },
      { label: 'Pricing', path: '/landing-page' },
      { label: 'Demo Gallery', path: '/landing-page' }
    ],
    company: [
      { label: 'About Us', path: '/landing-page' },
      { label: 'Careers', path: '/landing-page' },
      { label: 'Press Kit', path: '/landing-page' },
      { label: 'Contact', path: '/landing-page' }
    ],
    resources: [
      { label: 'Blog', path: '/landing-page' },
      { label: 'Help Center', path: '/landing-page' },
      { label: 'API Docs', path: '/landing-page' },
      { label: 'Community', path: '/landing-page' }
    ],
    legal: [
      { label: 'Privacy Policy', path: '/landing-page' },
      { label: 'Terms of Service', path: '/landing-page' },
      { label: 'Cookie Policy', path: '/landing-page' },
      { label: 'GDPR', path: '/landing-page' }
    ]
  };

  const socialLinks = [
    { icon: 'Facebook', label: 'Facebook', url: '#' },
    { icon: 'Twitter', label: 'Twitter', url: '#' },
    { icon: 'Instagram', label: 'Instagram', url: '#' },
    { icon: 'Linkedin', label: 'LinkedIn', url: '#' },
    { icon: 'Youtube', label: 'YouTube', url: '#' }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12 mb-8 md:mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4 md:mb-6">
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-md mr-3">
                <Icon name="Sparkles" size={24} color="var(--color-primary)" />
              </div>
              <span className="text-xl font-heading font-semibold text-foreground">
                VirtualTryOn Studio
              </span>
            </div>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 md:mb-6">
              Transform your online shopping experience with AI-powered virtual try-on technology. See how clothes look on you before you buy.
            </p>
            <div className="flex items-center space-x-3">
              {socialLinks?.map((social) => (
                <a
                  key={social?.label}
                  href={social?.url}
                  aria-label={social?.label}
                  className="w-9 h-9 md:w-10 md:h-10 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-base active:scale-[0.97]"
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm md:text-base font-heading font-semibold text-foreground mb-3 md:mb-4">
              Product
            </h3>
            <ul className="space-y-2 md:space-y-3">
              {footerLinks?.product?.map((link) => (
                <li key={link?.label}>
                  <button
                    onClick={() => navigate(link?.path)}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors duration-base"
                  >
                    {link?.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm md:text-base font-heading font-semibold text-foreground mb-3 md:mb-4">
              Company
            </h3>
            <ul className="space-y-2 md:space-y-3">
              {footerLinks?.company?.map((link) => (
                <li key={link?.label}>
                  <button
                    onClick={() => navigate(link?.path)}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors duration-base"
                  >
                    {link?.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm md:text-base font-heading font-semibold text-foreground mb-3 md:mb-4">
              Resources
            </h3>
            <ul className="space-y-2 md:space-y-3">
              {footerLinks?.resources?.map((link) => (
                <li key={link?.label}>
                  <button
                    onClick={() => navigate(link?.path)}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors duration-base"
                  >
                    {link?.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm md:text-base font-heading font-semibold text-foreground mb-3 md:mb-4">
              Legal
            </h3>
            <ul className="space-y-2 md:space-y-3">
              {footerLinks?.legal?.map((link) => (
                <li key={link?.label}>
                  <button
                    onClick={() => navigate(link?.path)}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors duration-base"
                  >
                    {link?.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs md:text-sm text-muted-foreground text-center md:text-left">
              &copy; {currentYear} VirtualTryOn Studio. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} color="var(--color-success)" />
                <span className="text-xs md:text-sm text-muted-foreground">
                  SSL Secured
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Lock" size={16} color="var(--color-success)" />
                <span className="text-xs md:text-sm text-muted-foreground">
                  GDPR Compliant
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import { FiGithub, FiLinkedin, FiInstagram, FiFacebook } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';

const links = [
  { icon: FiGithub, href: 'https://github.com/Ronelmelendrez', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/ronel-melendrez-a1a5022ba/', label: 'LinkedIn' },
  { icon: FiInstagram, href: 'https://www.instagram.com/kevzs01/', label: 'Instagram' },
  { icon: FiFacebook, href: 'https://www.facebook.com/kevin.melendrez.963', label: 'Facebook' },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-3">
      {links.map(({ icon: Icon, href, label }) => (
        <Button
          key={label}
          asChild
          variant="outline"
          size="icon"
          aria-label={label}
          className="h-12 w-12 rounded-[14px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_12px_24px_-10px_rgba(59,130,246,0.55)]"
        >
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Icon size={20} aria-hidden />
          </a>
        </Button>
      ))}
    </div>
  );
}

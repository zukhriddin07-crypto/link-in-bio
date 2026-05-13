import { 
  ShoppingBag, 
  Droplet, 
  Instagram, 
  Send, 
  Phone, 
  Mail, 
  Youtube,
  Link as LinkIcon 
} from "lucide-react";

export const IconHelper = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "shopping-bag":
      return <ShoppingBag className={className} />;
    case "droplet":
      return <Droplet className={className} />;
    case "instagram":
      return <Instagram className={className} />;
    case "send":
      return <Send className={className} />;
    case "phone":
      return <Phone className={className} />;
    case "mail":
      return <Mail className={className} />;
    case "youtube":
      return <Youtube className={className} />;
    default:
      return <LinkIcon className={className} />;
  }
};

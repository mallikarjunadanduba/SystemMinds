import { HeaderItem } from "@/types/menu";

export const headerData: HeaderItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  {
    label: "Services",
    href: "/#services",
    submenu: [
      { label: "Full Stack", href: "/#services-full-stack" },
      { label: "Project Planning", href: "/#services-project-planning" },
      { label: "Ui/Ux Design", href: "/#services-ui-ux" },
      { label: "Support & Maintenance", href: "/#services-support" },
    ],
  },
  { label: "Projects", href: "/#projects" },
  { label: "Career", href: "/#career" },
  { label: "Resources", href: "/#resources" },
  { label: "Contact", href: "/#contact" },
];

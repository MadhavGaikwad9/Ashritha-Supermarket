export type NavigationItem = {
  label: string;
  href: string;
};

export type NavigationGroup = {
  primary: NavigationItem[];
  footer: NavigationItem[];
};
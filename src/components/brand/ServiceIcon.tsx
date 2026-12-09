import { AppWindow, Globe, Layers, Monitor, Server, Smartphone, Wrench } from "lucide-react";

const icons = {
  "android-development": Smartphone,
  "flutter-development": Layers,
  "full-stack-development": Server,
  "mobile-app-development": AppWindow,
  "web-development": Globe,
  "custom-software-development": Wrench,
  "desktop-application-development": Monitor,
};

export function ServiceIcon({ slug, size = 24 }: { slug: string; size?: number }) {
  const Icon = icons[slug as keyof typeof icons] || Wrench;
  return <Icon size={size} strokeWidth={1.8} aria-hidden />;
}

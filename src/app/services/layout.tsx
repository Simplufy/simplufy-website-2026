import { Shell } from "@/components/onepage/shell";

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <Shell current="/services">{children}</Shell>;
}

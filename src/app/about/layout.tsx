import { Shell } from "@/components/onepage/shell";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <Shell current="/about">{children}</Shell>;
}

import { Shell } from "@/components/onepage/shell";

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return <Shell current="/how-it-works">{children}</Shell>;
}

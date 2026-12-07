import { Shell } from "@/components/onepage/shell";

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return <Shell current="/industries">{children}</Shell>;
}

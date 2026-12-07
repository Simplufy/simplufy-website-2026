import { Shell } from "@/components/onepage/shell";

export default function ResultsLayout({ children }: { children: React.ReactNode }) {
  return <Shell current="/case-studies">{children}</Shell>;
}

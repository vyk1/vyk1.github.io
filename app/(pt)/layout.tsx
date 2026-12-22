import type { Metadata } from "next";
import RootDocument from "@/components/RootDocument";

export const metadata: Metadata = {
  title: "Victoria Botelho Martins",
  description: "Backend Engineer — Java, AWS, Open Source, sistemas distribuídos.",
};

export default function PtLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="pt-br">{children}</RootDocument>;
}

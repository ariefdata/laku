"use client";

import { ThemeWrapper } from "@/components/ThemeWrapper";
import { DiscoveryProvider } from "@/context/DiscoveryContext";

export default function DiscoverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DiscoveryProvider>
      <ThemeWrapper>{children}</ThemeWrapper>
    </DiscoveryProvider>
  );
}

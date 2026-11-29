"use client";

import { usePathname } from "next/navigation";
import AnnouncementBar from "./AnnouncementBar";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutShellProps {
  children: React.ReactNode;
}

export default function LayoutShell({ children }: LayoutShellProps) {
  const pathname = usePathname();

  // Hide public storefront header/footer on specialized screens:
  // - Kitchen Display System (KDS): dedicated full-screen tablet/monitor view
  // - Admin Portal (/admin/*): has its own dedicated SaaS sidebar and top navigation
  const isDedicatedScreen =
    pathname?.startsWith("/kitchen") || pathname?.startsWith("/admin");

  if (isDedicatedScreen) {
    return <>{children}</>;
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

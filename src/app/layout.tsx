import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/base/sidebar";
import ThemeLayout from "@/components/base/theme";
import { SidebarNav } from "@/components/base/sidebar/sidebar-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eu sou Diabético",
  description: "App para controle glicêmico e muito mais..",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeLayout>
          <SidebarProvider>
            <AppSidebar />

            <SidebarInset className="min-h-screen">
              <main className="h-full w-full">
                <SidebarNav />

                <div className="min-h-[calc(100%-4rem)]">
                  {/* <Toaster /> */}
                  {children}
                </div>
              </main>
            </SidebarInset>
          </SidebarProvider>
        </ThemeLayout>
      </body>
    </html>
  );
}

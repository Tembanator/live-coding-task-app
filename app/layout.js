import "./globals.css";
import { Toaster } from "sonner";
export const metadata = {
  title: "Task Management App",
  description: "A simple task management application built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}

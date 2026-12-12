import type { Metadata } from "next";
import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-500.css";
import "@fontsource/jost/latin-600.css";
import "@fontsource/jost/latin-700.css";
import "@fontsource/libre-baskerville/latin-400.css";
import "@fontsource/libre-baskerville/latin-400-italic.css";
import "@fontsource/libre-baskerville/latin-700.css";
import "@fontsource/libre-baskerville/latin-700-italic.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";
import { AuthProvider } from '../lib/auth/AuthContext';
import { PostHogProvider } from './providers';
import Navigation from './components/ui/navigation';

export const metadata: Metadata = {
  title: "ThinkHaven",
  description: "Pressure-test your strategy before the room does. AI that challenges your thinking instead of validating it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body
        className="font-body antialiased bg-cream text-ink"
      >
        <PostHogProvider>
          <AuthProvider>
            <Navigation />
            {children}
          </AuthProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}

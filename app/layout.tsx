import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aman Mishra — Senior Backend Engineer",
  description: "Portfolio and mentorship by Aman Mishra (Java, Spring Boot, Kafka, SQL, AWS).",
  openGraph: {
    title: "Aman Mishra — Senior Backend Engineer",
    description: "Portfolio and mentorship by Aman Mishra (Java, Spring Boot, Kafka, SQL, AWS).",
    images: ["/og-image.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Mishra — Senior Backend Engineer",
    description: "Portfolio and mentorship by Aman Mishra (Java, Spring Boot, Kafka, SQL, AWS).",
    images: ["/og-image.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Scroll Animation Assignment",
  description: "GSAP Scroll Animation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
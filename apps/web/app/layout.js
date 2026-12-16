import "./globals.css";

export const metadata = {
  title: "DevSphere",
  description:
    "AI-Powered Developer Collaboration & Project Management Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
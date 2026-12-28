import "./globals.css";

export const metadata = {
  title: "Tasks",
  description: "A simple to-do app for testing Next 13 features with vps ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

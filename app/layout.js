import "./globals.css";

export const metadata = {
  title: "Sunaina Mogasala | Full Stack Developer",
  description: "Portfolio of Sunaina Mogasala",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
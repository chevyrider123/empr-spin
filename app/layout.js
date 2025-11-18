import "./globals.css";

export const metadata = {
  title: "EMPR Token Spin",
  description: "Take a turn with the EMPR Token Spin Today!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

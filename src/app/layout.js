import "./globals.css";

export const metadata = {
  title: "Jithendra — Portfolio",
  description: "Full-stack Gen AI engineer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Dancing+Script:wght@700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

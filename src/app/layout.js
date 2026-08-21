import ClickSpark from "@/components/site/ClickSpark";
import IOSCursor from "@/components/site/IOSCursor";
import MobileWarning from "@/components/site/MobileWarning";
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
      <body>
        {/* I set the spark color to a pink-500 hex to match your portfolio's accent gradient */}
        <ClickSpark
          sparkColor="#8b5cf6"
          sparkSize={12}
          sparkRadius={20}
          sparkCount={8}
          duration={400}
        />
        <IOSCursor />
        <MobileWarning />

        {children}
      </body>
    </html>
  );
}

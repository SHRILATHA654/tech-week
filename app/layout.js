
import "./globals.css";
import { MessageProvider } from "../src/app/context/MessageContext";

export const metadata = {
  title: "CyberNova",
  description: "Your protection against online scams",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MessageProvider>
          {children}
        </MessageProvider>
      </body>
    </html>
  );
}



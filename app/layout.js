
import "./globals.css";
import { MessageProvider } from "../src/app/context/MessageContext";
import { AuthProvider } from "../src/app/context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <MessageProvider>
            {children}
          </MessageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

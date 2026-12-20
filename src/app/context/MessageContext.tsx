
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import { saveHistory } from "../lib/historyService";
import { useAuth } from "./AuthContext";

interface MessageContextType {
  message: string;
  setMessage: (value: string) => void;
  result: string;
  warnings: string[];
  checkMessage: () => void;
  clearMessage: () => void;
}

const MessageContext = createContext<MessageContextType | undefined>(
  undefined
);

export function MessageProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);

  const { user } = useAuth();

  async function checkMessage() {
    if (!message.trim()) {
      setResult("Please enter a message first.");
      setWarnings([]);
      return;
    }

    const text = message.toLowerCase();
    const detected: string[] = [];

    const suspiciousWords = [
      "urgent",
      "immediately",
      "account blocked",
      "verify your account",
      "claim your prize",
      "lottery",
      "free gift",
      "click here",
      "limited time",
      "congratulations",
    ];

    const sensitiveWords = [
      "otp",
      "password",
      "pin",
      "cvv",
      "bank details",
      "credit card",
    ];

    if (suspiciousWords.some((word) => text.includes(word))) {
      detected.push("Suspicious or urgent language detected");
    }

    if (sensitiveWords.some((word) => text.includes(word))) {
      detected.push("Request for sensitive information detected");
    }

    if (/https?:\/\/|www\./i.test(message)) {
      detected.push("Message contains a web link");
    }

    if (/\b(bit\.ly|tinyurl\.com|cutt\.ly)\b/i.test(message)) {
      detected.push("Shortened link detected");
    }

    let finalResult = "";

    if (detected.length >= 3) {
      finalResult = "Potentially Fraudulent";
    } else if (detected.length > 0) {
      finalResult = "Suspicious";
    } else {
      finalResult = "No obvious warning signs found";
    }

    setResult(finalResult);
    setWarnings(detected);

    // Save the checking result in Firebase
    if (user) {
      try {
        await saveHistory(user.uid, {
          type: "Message Check",
          content: message,
          result: finalResult,
          warnings: detected,
        });
      } catch (error) {
        console.error("Failed to save message history:", error);
      }
    }
  }

  function clearMessage() {
    setMessage("");
    setResult("");
    setWarnings([]);
  }

  return (
    <MessageContext.Provider
      value={{
        message,
        setMessage,
        result,
        warnings,
        checkMessage,
        clearMessage,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
}

export function useMessage() {
  const context = useContext(MessageContext);

  if (!context) {
    throw new Error("useMessage must be used inside MessageProvider");
  }

  return context;
}

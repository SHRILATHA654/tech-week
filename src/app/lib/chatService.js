import { ref, push, set, onValue, remove } from "firebase/database";
import { db } from "./firebase";

// Save a chatbot conversation
export async function saveChat(uid, messages) {
  const chatRef = ref(db, `users/${uid}/chatHistory`);
  const newChatRef = push(chatRef);

  await set(newChatRef, {
    messages,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });

  return newChatRef.key;
}

// Listen to previous conversations
export function listenToChats(uid, callback) {
  const chatRef = ref(db, `users/${uid}/chatHistory`);

  return onValue(chatRef, (snapshot) => {
    const data = snapshot.val() || {};

    const chats = Object.entries(data).map(([id, chat]) => ({
      id,
      ...chat,
    }));

    callback(chats);
  });
}

// Delete a conversation
export async function deleteChat(uid, chatId) {
  const chatRef = ref(db, `users/${uid}/chatHistory/${chatId}`);
  await remove(chatRef);
}
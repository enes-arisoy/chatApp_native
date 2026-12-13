import { useState, useEffect, useCallback } from "react";
import { useLocalSearchParams } from "expo-router";
import { GiftedChat } from "react-native-gifted-chat";
import { SafeAreaView } from "react-native-safe-area-context";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../../../components/firebase";
import { doc, onSnapshot, updateDoc, arrayUnion, setDoc } from "firebase/firestore";

const Chat = () => {
  const { chatId } = useLocalSearchParams();
  const [messages, setMessages] = useState([]);
  const [uid, setUid] = useState("");
  const [name, setName] = useState("");

  // AUTH
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
        setName(user.displayName || "User");
      }
    });

    return unsubscribe;
  }, []);

  // MESSAGES
  useEffect(() => {
  if (!chatId) return;

  const unsubscribe = onSnapshot(doc(db, "chats", chatId), (snapshot) => {
    if (!snapshot.exists()) return;

    const data = snapshot.data();
    console.log("Chat data:", data);

    const formatted = (data.messages || []).map((m) => ({
      _id: m._id,
      text: m.text,
      createdAt: m.createdAt?.toDate
        ? m.createdAt.toDate()
        : new Date(m.createdAt),
      user: m.user,
    }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setMessages(formatted);
  });

  return unsubscribe;
}, [chatId]);

  // SEND MESSAGE
  const onSend = useCallback(
  async (newMessages = []) => {
    if (!chatId || !uid) return;

    const message = newMessages[0];

    const msg = {
      _id: message._id,
      text: message.text,
      createdAt: message.createdAt,
      user: {
        _id: uid,
        name: name,
      },
    };

    await setDoc(
      doc(db, "chats", chatId),
      {
        messages: arrayUnion(msg),
      },
      { merge: true }
    );
  },
  [chatId, uid, name]
);

  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: "#fff" }}>
      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{
          _id: uid,
          name: name,
        }}
      />
    </SafeAreaView>
  );
};

export default Chat;

import { router } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
} from "firebase/firestore";
import { Fragment, useEffect, useState } from "react";
import { Text } from "react-native";
import {
  Avatar,
  Button,
  Dialog,
  Divider,
  FAB,
  List,
  Portal,
  TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../../global.css";
import { auth, db } from "../../components/firebase";

const ChatList = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [chats, setChats] = useState([]);

  
const createNewChat = async () => {
  const currentUserEmail = auth.currentUser?.email?.trim();
  const targetEmail = userEmail.trim();

  if (!currentUserEmail || !targetEmail) {
    console.log("Kullanıcı girişi veya e-posta eksik.");
    return;
  }

  try {
    const docRef = await addDoc(collection(db, "chats"), {
      users: [currentUserEmail, targetEmail],
      createdAt: Date.now(),
    });

    setUserEmail("");
    setIsVisible(false);

    router.push(`/(auth)/chat/${docRef.id}`);

  } catch (error) {
    console.error("Error creating new chat:", error);
  }
};


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setEmail(user.email || "");
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!auth.currentUser?.email) return;

    const q = query(
      collection(db, "chats"),
      where("users", "array-contains", email),
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const chatsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      console.log(chatsData);
      setChats(chatsData);
    });

    return unsubscribe;
  }, [email]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text className="text-2xl font-bold text-center mt-8">ChatList</Text>

      {chats.map((chat) => {
        const otherUser = chat.users?.find(
          (user) => user !== auth.currentUser?.email,
        );

        return (
          <Fragment key={chat.id}>
            <List.Item
              title={otherUser}
              description={chat?.messages?.length
    ? chat.messages[0].text
    : "No messages yet"}
              left={() => (
                <Avatar.Text
                  label={(otherUser || "U").slice(0, 2).toUpperCase()}
                  size={48}
                />
              )}
              style={{ paddingHorizontal: 16 }}
              onPress={() => router.push(`/(auth)/chat/${chat.id}`)}
            />

            <Divider
              style={{
                marginLeft: 72,
                marginVertical: 6,
              }}
            />
          </Fragment>
        );
      })}

      <Portal>
        <Dialog visible={isVisible} onDismiss={() => setIsVisible(false)}>
          <Dialog.Title>New Chat</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Enter user email"
              keyboardType="email-address"
              value={userEmail}
              onChangeText={setUserEmail}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setIsVisible(false)}>Cancel</Button>
            <Button onPress={createNewChat}>Save</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <FAB
        icon="plus"
        style={{
          position: "absolute",
          right: 16,
          bottom: 16,
        }}
        onPress={() => setIsVisible(true)}
      />
    </SafeAreaView>
  );
};

export default ChatList;

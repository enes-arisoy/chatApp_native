import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Avatar, Button, Subheading, Title } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../../components/firebase";

const Settings = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleLogOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setName(user.displayName || "User Name");
        setEmail(user.email || "user@name.com");
      } else {
        setName("User Name");
        setEmail("user@name.com");
      }
      console.log(name)
    });
  }, []);
  return (
    <SafeAreaView
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      <Avatar.Text label="UN" />
      <Title>{name}</Title>
      <Subheading>{email}</Subheading>
      <Button onPress={handleLogOut}>Sign Out</Button>
    </SafeAreaView>
  );
};

export default Settings;

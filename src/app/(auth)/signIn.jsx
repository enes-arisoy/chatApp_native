import { router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../components/firebase";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signIn = async () => {
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      router.push("(tabs)/chatList");
      
    } catch (error) {
      console.error("Error signing in:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="m-4">
      <Text className="text-2xl text-center font-bold mb-4">SignIn</Text>

      <TextInput
        label="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
        style={{ marginTop: 16 }}
      />
      <TextInput
        label="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        style={{ marginTop: 16, marginBottom: 16 }}
      />
      <Button
        mode="contained"
        onPress={signIn}
        loading={loading}
        disabled={loading}
      >
        Sign In
      </Button>
      <Button onPress={() => router.push("(auth)/signUp")}>
        Do not have an account? Sign Up
      </Button>
    </View>
  );
};

export default SignIn;

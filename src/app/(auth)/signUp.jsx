import { router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { Button, Subheading, TextInput } from "react-native-paper";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../components/firebase";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const register = async () => {
    setLoading(true);
    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      await response.user.updateProfile({ displayName: name });
      router.push("/chatList");
    } catch (error) {
      setLoading(false);
      setError(error.message);
    }
  };

  return (
    <View className="m-4">
      <Text className="text-2xl text-center font-bold mb-4">SignUp</Text>
      {error && <Subheading className="text-red-500">Error: {error}</Subheading>}
      <TextInput
        label="Name"
        value={name}
        onChangeText={(text) => setName(text)}
      />
      <TextInput
        label="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={(text) => setEmail(text)}
        style={{ marginTop: 16 }}
      />
      <TextInput
        label="Password"
        value={password}
        secureTextEntry
        onChangeText={(text) => setPassword(text)}
        style={{ marginTop: 16, marginBottom: 16 }}
      />
      <Button mode="contained" onPress={register}>
        Sign Up
      </Button>
      <Button onPress={() => router.push("/signIn")}>
        Already have an account? Sign In
      </Button>
    </View>
  );
};

export default SignUp;

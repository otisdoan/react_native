import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
// import { useDispatch } from "react-redux";
// import { setCredentials } from "@/store/auth/auth.slice";
// import { authApi } from "@/services/auth.api";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  //   const dispatch = useDispatch();

  //   const handleLogin = async () => {
  //     try {
  //       const res = await authApi.login(email, password);
  //       dispatch(setCredentials({ token: res.data.token, user: res.data.user }));
  //     } catch (e: any) {
  //       setError(e.response?.data?.message || "Login failed");
  //     }
  //   };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        className="text-red-200"
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginVertical: 5, padding: 10 }}
      />
      {error && <Text style={{ color: "red" }}>{error}</Text>}
      <Button title="Login" color={"red"} />
    </View>
  );
}

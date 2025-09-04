import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useRouter } from "expo-router";
import { ClickSpark } from '@appletosolutions/reactbits';

export default function HomePage() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/"); // kembali ke login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Selamat Datang di Home!</Text>
      <ClickSpark sparkColor="#ff6b6b" sparkCount={12}>
  <button className="btn-primary">Click for sparks! ✨</button>
</ClickSpark>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});

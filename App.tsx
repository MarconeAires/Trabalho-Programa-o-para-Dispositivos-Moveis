// App.tsx
import { StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context"; // importante
import ServicesScreen from "./src/pages/servicos"; // <-- import correto

export default function App() {
  return (
    <SafeAreaProvider>
      <ServicesScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});

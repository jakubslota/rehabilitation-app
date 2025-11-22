import { StatusBar } from "expo-status-bar";
import AuthContextProvider from "./context/AuthContext";
import AppNavigator from "./components/AppNavigator";

export default function App() {
  return (
    <AuthContextProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </AuthContextProvider>
  );
}

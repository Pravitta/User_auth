import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthContext } from "../auth/AuthContext";

import LoadingScreen from "../screens/LoadingScreen";
import LoginScreen from "../screens/LoginScreen";
import AdminHomeScreen from "../screens/AdminHomeScreen";
import UserHomeScreen from "../screens/UserHomeScreen";

const Stack = createNativeStackNavigator();

function AuthedStack() {
  const { role } = useContext(AuthContext);

  return (
    <Stack.Navigator>
      {role === "admin" ? (
        <Stack.Screen name="AdminHome" component={AdminHomeScreen} options={{ title: "Admin" }} />
      ) : (
        <Stack.Screen name="UserHome" component={UserHomeScreen} options={{ title: "Home" }} />
      )}
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { initializing, user } = useContext(AuthContext);

  if (initializing) return <LoadingScreen />;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <Stack.Screen name="Authed" component={AuthedStack} options={{ headerShown: false }} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}


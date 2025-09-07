import React from "react";
import { KeyboardAvoidingView, ScrollView, StyleSheet, View, Text, TextInput, Pressable } from "react-native";
// import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootParamList } from "../../App";

const PUBLIC_URL = "https://be6c3e242f29.ngrok-free.app";

export default function SignInscreen() {

  const navigation = useNavigation<NativeStackNavigationProp<RootParamList>>();

  const [getEmail, setEmail] = React.useState("");
  const [getPassword, setPassword] = React.useState("");

  return (
    <KeyboardAvoidingView behavior={"padding"} keyboardVerticalOffset={40} style={styles.container}>
      <AlertNotificationRoot>
        <ScrollView style={styles.subContainer} contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>Welcome for Todo App </Text>
            <Text >Sign in to keep track of your todos </Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              inputMode="email"
              style={styles.input}
              placeholder="Email Address"
              onChangeText={setEmail}
              value={getEmail}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              inputMode="text"
              secureTextEntry
              style={styles.input}
              placeholder="Password"
              onChangeText={setPassword}
              value={getPassword}
            />
          </View>

          <View style={styles.btnContainer}>
            <Pressable
              style={styles.button}
              onPress={async () => {
                const loginDetails = { email: getEmail, password: getPassword };
                const loginJSON = JSON.stringify(loginDetails);

                const response = await fetch(PUBLIC_URL + "/Todo/SignIn", {
                  method: "POST",
                  body: loginJSON,
                  headers: { "Content-Type": "application/json" },
                });

                if (response.ok) {
                  const json = await response.json();
                  if (json.status) {
                    Toast.show({
                      type: ALERT_TYPE.SUCCESS,
                      title: "Success",
                      textBody: "Congrats! Account created successfully",
                    });
                  navigation.replace("Home");
                  } else {
                    Toast.show({
                      type: ALERT_TYPE.WARNING,
                      title: "WARNING",
                      textBody: json.message,
                    });
                  }
                } else {
                  Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: "WARNING",
                    textBody: "Something went wrong. Loading failed...",
                  });
                }
              }}
            >
              <Text style={styles.btnText}>Sign In</Text>
            </Pressable>
          </View>

          <View style={styles.btnContainer}>
            <Pressable style={styles.createButton} onPress={() => navigation.navigate("SignUp")} >
              <Text style={styles.createBtnText}>Create Account</Text>
            </Pressable>
          </View>
        </ScrollView>
      </AlertNotificationRoot>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  headerText: {
    fontWeight: "bold",
    fontSize: 30,
    color: "#1d3557",
  },
  createBtnText: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#1d3557",
  },
  createButton: {
    justifyContent: "center",
    alignItems: "center",
    height: 50,
    borderRadius: 10,
    backgroundColor: "#a8dadc",
    borderWidth: 1,
    borderColor: "#1d3557",
  },
  btnText: {
    fontWeight: "bold",
    fontSize: 18,
    color: "white",
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    height: 50,
    borderRadius: 10,
    backgroundColor: "#457b9d", 
  },
  btnContainer: {
    marginVertical: 8,
  },
  input: {
    borderColor: "#adb5bd",
    borderWidth: 1,
    borderRadius: 10,
    height: 45,
    paddingLeft: 10,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  label: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 5,
    color: "#1d3557",
  },
  inputContainer: {
    marginVertical: 8,
  },
  subContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
});

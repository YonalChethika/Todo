import React, { useEffect } from "react";
import { useState } from 'react';
import { KeyboardAvoidingView, Alert, Button, Pressable, ScrollView, StyleSheet, Text, View, Image, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from 'expo-image-picker';
import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';

import { RouteProp,useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootParamList } from "../../App";



const PUBLIC_URL = "https://be6c3e242f29.ngrok-free.app";

export default function SignUpScreen() {

    const navigation = useNavigation<NativeStackNavigationProp<RootParamList>>();

  const [image, setImage] = useState<string | null>(null);

  

  const [getFullName, setFullName] = React.useState("");
  const [getEmail, setEmail] = React.useState("");
  const [getPassword, setPassword] = React.useState("");
  const [getConfirmPassword, setConfirmPassword] = React.useState("");


 



  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });




    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }

    console.log(image);
  };

  return (
     <KeyboardAvoidingView behavior={"padding"} keyboardVerticalOffset={40} style={styles.container}>
    <AlertNotificationRoot>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollcontent}>
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Create Account</Text>
          <Text style={styles.subTtile}>Fill in the information below to create your account.</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.imageContainer}>
            <Pressable onPress={pickImage} style={styles.imageUploader}>
              {image ? (
                <Image source={{ uri: image }} style={styles.profileImage} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imageText}>+</Text>
                  <Text style={styles.imageLable}>Add Image</Text>
                </View>
              )}
            </Pressable>
          </View>

          <View style={styles.inputContainer} >
            <Text style={styles.lable}>Full Name</Text>
            <TextInput placeholder="Insert your full name" style={styles.input} onChangeText={setFullName} value={getFullName} />
          </View>

         

          <View style={styles.inputContainer}>
            <Text style={styles.lable}>Email</Text>
            <TextInput placeholder="Insert your Email" style={styles.input} keyboardType="email-address" onChangeText={setEmail} value={getEmail} />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.lable}>Password</Text>
            <TextInput placeholder="Insert your New Password" style={styles.input} secureTextEntry onChangeText={setPassword} value={getPassword} />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.lable}>Comfirm Password</Text>
            <TextInput placeholder="Comfirm your Password" style={styles.input} secureTextEntry onChangeText={setConfirmPassword} value={getConfirmPassword} />
          </View>

          

          <View style={styles.buttonContainer} >
            <Pressable style={styles.backButton}  onPress={()=>{ navigation.goBack();} }>
              <Text style={styles.backButtonText}>Go Back</Text>
            </Pressable>




            <Pressable style={styles.saveButton}
              onPress={async () => {

                let formData = new FormData();
                formData.append("fullName", getFullName);
                formData.append("email", getEmail);
                formData.append("password", getPassword);
                formData.append("confirmPassword", getConfirmPassword);
               

                if (image) {
                  formData.append("profileImage", {
                    uri: image,
                    name: "profile.jpg",
                    type:"image/jpg"
                  } as any);
                }
                const response = await fetch(
             PUBLIC_URL + "/Todo/NewAccount",
                  {
                    method: "POST",
                    body: formData,
                    

                  }
                );
                if (response.ok) {
                  const json = await response.json();
                  if(json.status){
                  Toast.show({
                    type: ALERT_TYPE.SUCCESS,
                    title: "Success",
                    textBody: "Congrats!  Account created successfully",
                    
                  });
                  setFullName("");
                  setEmail("");
                  setPassword("");
                  setConfirmPassword("");
                  setImage("");

                    navigation.replace("SignIn");
                }else{
                 
                   Toast.show({
                    type: ALERT_TYPE.DANGER,
                    title: "Warning",
                    textBody: json.message,
                  });
                }
                } else {
                  Toast.show({
                    type: ALERT_TYPE.DANGER,
                    title: "Warning",
                    textBody: "Something went wrong. Account creation failed!",
                  });
                }
              
              }}>
              <Text style={styles.saveButtonText}>Create Account</Text>
            </Pressable>
          </View>

        </View>


      </ScrollView>
    </AlertNotificationRoot>
    </KeyboardAvoidingView>
  );


}

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  backButton: {
    flex: 0.45,
    backgroundColor: 'transparent',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#999999",
  },
  backButtonText: {
    color: "#0b0b0bff",
    fontSize: 16,
    fontWeight: "bold",
  },
  saveButton: {
    flex: 0.45,
    backgroundColor: "#4A90E2",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fdfbfbff",
    fontSize: 16,
    fontWeight: "bold",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#666666",
    borderRadius: 8,
    backgroundColor: "#ffffff",
  },
  picker: {
    height: 50,
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  lable: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000ff",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#3f3e3eff",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  form: {
    flex: 1,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  imageUploader: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#3f3e3eff",
    borderStyle: "dashed",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  imagePlaceholder: {
    alignItems: "center",
  },
  imageText: {
    fontSize: 36,
    color: "#999999",
    marginBottom: 5,
  },
  imageLable: {
    fontSize: 14,
    color: "#666666",
  },
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollcontent: {
    flexGrow: 1,
    padding: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 28,

  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 10,
  },
  subTtile: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    lineHeight: 22,
  },

});

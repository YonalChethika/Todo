

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from './src/Splash';
import HomeScreen from './src/screen/Home';  
import { ProfileScreen } from './src/screen/Profile';
import SignUpScreen from './src/screen/SignUp'; 
import SignInScreen from './src/screen/SignIn';


export type RootParamList = {
  Splash: undefined;
    SignUp: undefined; 
    SignIn: undefined;
  Home: undefined;
   
  Profile: { userId: number; name: string };
};

const Stack = createNativeStackNavigator<RootParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
         <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
          options={{ headerShown: false }}
        />
      
         <Stack.Screen name="SignIn" component={SignInScreen}  options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}



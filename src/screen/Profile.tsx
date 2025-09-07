import { RouteProp, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button, Text, View } from "react-native";
import { RootParamList } from "../../App";


type  PrfileNavigationProps = RouteProp<RootParamList, "Profile">;
type Props ={
    route:PrfileNavigationProps;
}

export function ProfileScreen({route}: Props){
    const navigate = useNavigation();
    return(
        <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
            <Button title="Go Back" onPress={()=>{navigate.goBack()}}/>
                <View>
                    <Text> User Id: {route.params?.userId}</Text>
                    <Text> User Name: {route.params?.name}</Text>
                </View>
        </View>
        
    );
}
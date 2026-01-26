import {Stack} from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function RootLayout() {
    return <Stack
        screenOptions={{
            headerStyle: {backgroundColor: '#6200EE'},
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {fontWeight: 'bold'},
        }}
    >
        <Stack.Screen
            name="index"
            options={{
                title: " Home",
                headerLeft: (props) => (
                              <Ionicons name="calendar" size={24} color="white" style={{marginLeft: 15}}/>
                          )
            }}
        />
        <Stack.Screen name="page2" options={{title: "Page 2"}}/>
    </Stack>
}

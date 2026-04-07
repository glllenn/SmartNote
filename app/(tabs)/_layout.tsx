import { Tabs } from "expo-router";
import { Compass, FileText } from "lucide-react-native";
import { View } from "react-native";
import { Drawer } from 'expo-router/drawer';
import CustomDrawer from '../../app/src/components/CustomDrawer';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          height: 64,
          borderRadius: 25,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 20,
          elevation: 5,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: "#3b82f6",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarLabelStyle: { fontWeight: "700", fontSize: 10 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "NOTES",
          tabBarIcon: ({ color }) => (
            <View style={{ alignItems: "center" }}>
              <FileText size={22} color={color} />
              {color === "#3b82f6" && (
                <View
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: "#3b82f6",
                    marginTop: 4,
                  }}
                />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: "DISCOVER",
          tabBarIcon: ({ color }) => <Compass size={22} color={color} />,
        }}
      />
      <Drawer
        drawerContent={(props: any) => <CustomDrawer {...props} />}
        screenOptions={{ headerShown: false, drawerType: "front" }}
      />
    </Tabs>
  );
}

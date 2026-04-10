import { Drawer } from "expo-router/drawer";
import CustomDrawer from "../../app/src/components/CustomDrawer";

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { width: "75%" },
      }}
    >
      <Drawer.Screen name="(tabs)" options={{ drawerLabel: "Home" }} />
      <Drawer.Screen name="screens/profile" options={{ drawerItemStyle: { display: "none" } }} />
      <Drawer.Screen name="screens/edit-profile" options={{ drawerItemStyle: { display: "none" } }} />
      <Drawer.Screen name="screens/favorites" options={{ drawerItemStyle: { display: "none" } }} />
      <Drawer.Screen name="screens/archive" options={{ drawerItemStyle: { display: "none" } }} />
      <Drawer.Screen name="screens/trash" options={{ drawerItemStyle: { display: "none" } }} />
      <Drawer.Screen name="screens/settings" options={{ drawerItemStyle: { display: "none" } }} />
    </Drawer>
  );
}

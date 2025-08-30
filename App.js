// App.js
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button, Text, View } from 'react-native';
import 'react-native-gesture-handler'; // importante para Drawer

import HomeScreen from './src/screens/HomeScreen';
import PlayListDetailScreen from './src/screens/PlaylistDetailScreen';
import Perfil from './src/screens/ProfileScreen';

// Tema oscuro (opcional)
const MyTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#19A05A',
    background: '#0B0F1A',
    card: '#0E1225',
    text: '#FFFFFF',
    border: '#232A43',
  },
};

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Pantalla simple para el Drawer
function SettingsScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff' }}>Pantalla de Configuración</Text>
    </View>
  );
}

// Stack principal con tu flujo
function MainStack() {
  return (
    <Stack.Navigator
      initialRouteName="Inicio"
      screenOptions={{
        headerStyle: { backgroundColor: '#0E1225' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '800' },
        contentStyle: { backgroundColor: '#0B0F1A' },
      }}
    >
      <Stack.Screen
        name="Inicio"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Inicio',
          headerLeft: () => (
            <Button
              title="Menú"
              onPress={() => navigation.getParent()?.openDrawer()}
              color="#19A05A"
            />
          ),
        })}
      />
      <Stack.Screen
        name="Perfil"
        component={Perfil}
        options={({ navigation }) => ({
          title: 'Perfil',
          headerLeft: () => (
            <Button
              title="Menú"
              onPress={() => navigation.getParent()?.openDrawer()}
              color="#19A05A"
            />
          ),
        })}
      />
      <Stack.Screen
        name="DetallePlayList"
        component={PlayListDetailScreen}
        options={({ route, navigation }) => ({
          title: route?.params?.titleList
            ? `Playlist: ${route.params.titleList}`
            : 'Detalle de Playlist',
          headerLeft: () => (
            <Button
              title="Menú"
              onPress={() => navigation.getParent()?.openDrawer()}
              color="#19A05A"
            />
          ),
        })}
      />
    </Stack.Navigator>
  );
}





export default function App() {
  return (
    <NavigationContainer theme={MyTheme}>
      <Drawer.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0E1225' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '800' },
          drawerActiveTintColor: '#19A05A',
          drawerInactiveTintColor: '#FFFFFF',
          drawerStyle: { backgroundColor: '#0B0F1A' },
        }}
      >
        <Drawer.Screen
          name="App"
          component={MainStack}
          options={{ title: 'Iniciar Seción', headerShown: false }}
        />
        <Drawer.Screen
          name="Config"
          component={SettingsScreen}
          options={{ title: 'Configuración' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
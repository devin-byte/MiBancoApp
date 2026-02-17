import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ProveedorBanco } from "./context/ContextoBanco";
import Inicio from "./screen/Inicio";
import Transferencias from "./screen/PantallaTransferir";
import Historial from "./screen/Historial";

type ListaPestanias = {
  Inicio: undefined;
  Transferencias: undefined;
  Histórico: undefined;
};

const Pestañas = createBottomTabNavigator<ListaPestanias>();

export default function App() {
  return (
    <ProveedorBanco>
      <NavigationContainer>
        <Pestañas.Navigator
          screenOptions={{
            headerShown: true,
          }}
        >
          <Pestañas.Screen name="Inicio" component={Inicio} />
          <Pestañas.Screen  name="Transferencias"component={Transferencias}
          />
          <Pestañas.Screen name="Histórico" component={Historial}
          />
        </Pestañas.Navigator>
      </NavigationContainer>
    </ProveedorBanco>
  );
}
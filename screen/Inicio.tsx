import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { ContextoBanco } from "../context/ContextoBanco";

const Inicio: React.FC = () => {
  const { saldo, depositarSaldo } = useContext(ContextoBanco);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>
        Bienvenido a la Aplicación de MiBanco
      </Text>

      <Text style={estilos.saldo}>
        Saldo Actual: L.{saldo.toLocaleString()}
      </Text>

      <Button title="Depositar L.500" onPress={depositarSaldo} />
    </View>
  );
};

export default Inicio;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  saldo: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
  },
});
import React, { useContext } from "react";
import {View,Text,FlatList,StyleSheet,} from "react-native";
import { ContextoBanco } from "../context/ContextoBanco";

const Historial: React.FC = () => {
  const { transacciones } = useContext(ContextoBanco);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>
        Total de Transacciones: {transacciones.length}
      </Text>

      <FlatList data={transacciones} keyExtractor={(item) => item.id} renderItem={({ item }) => (
          <View style={estilos.item}>
            <Text>{item.descripcion}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default Historial;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20},
  titulo: {
    fontSize: 18,
    marginBottom: 15},
  item: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10},
});
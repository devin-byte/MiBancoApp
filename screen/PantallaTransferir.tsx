import React, { useState, useContext } from "react";
import {View,TextInput,Button,Alert,StyleSheet,} from "react-native";
import { ContextoBanco } from "../context/ContextoBanco";

const Transferencias: React.FC = () => {
  const { transferirSaldo } = useContext(ContextoBanco);

  const [numeroCuenta, setNumeroCuenta] = useState<string>("");
  const [nombreDestinatario, setNombreDestinatario] = useState<string>("");
  const [monto, setMonto] = useState<string>("");

  const manejarTransferencia = () => {
    const montoNumero = parseFloat(monto);

    if (!montoNumero || montoNumero <= 0) {
      Alert.alert("Ingrese un monto válido");
      return;
    }

    const exito = transferirSaldo(montoNumero);

    if (!exito) {
      Alert.alert(
        "No tiene pisto para la transferencia"
      );
      return;
    }

    Alert.alert("Transferencia exitosa");

    setNumeroCuenta("");
    setNombreDestinatario("");
    setMonto("");
  };

  return (
    <View style={estilos.contenedor}>
      <TextInput placeholder="Número de Cuenta" style={estilos.input} value={numeroCuenta} onChangeText={setNumeroCuenta}
      />

      <TextInput placeholder="Destinatario" style={estilos.input}value={nombreDestinatario}  onChangeText={setNombreDestinatario}
      />

      <TextInput placeholder="Monto a Transferir" keyboardType="numeric"style={estilos.input} value={monto} onChangeText={setMonto}
      />

      <Button title="Transferir Saldo" onPress={manejarTransferencia} />
    </View>
  );
};

export default Transferencias;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
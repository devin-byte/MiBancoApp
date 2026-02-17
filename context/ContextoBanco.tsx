import React, { createContext, useState, ReactNode } from "react";

type Transaccion = {
  id: string;
  descripcion: string;
};

type TipoContextoBanco = {
  saldo: number;
  transacciones: Transaccion[];
  depositarSaldo: () => void;
  transferirSaldo: (monto: number) => boolean;
};

export const ContextoBanco = createContext<TipoContextoBanco>(
  {} as TipoContextoBanco
);

type Propiedades = {
  children: ReactNode;
};

export const ProveedorBanco = ({ children }: Propiedades) => {
  const [saldo, setSaldo] = useState<number>(10000);
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

  const depositarSaldo = () => {
    setSaldo((anterior) => anterior + 500);

    setTransacciones((anterior) => [
      {
        id: Date.now().toString(),
        descripcion: "Depósito de L.500",
      },
      ...anterior,
    ]);
  };

  const transferirSaldo = (monto: number): boolean => {
    if (monto > saldo) {
      return false;
    }

    setSaldo((anterior) => anterior - monto);

    setTransacciones((anterior) => [
      {
        id: Date.now().toString(),
        descripcion: `Transferencia de L.${monto}`,
      },
      ...anterior,
    ]);

    return true;
  };

  return (
    <ContextoBanco.Provider
      value={{
        saldo,
        transacciones,
        depositarSaldo,
        transferirSaldo,
      }}
    >
      {children}
    </ContextoBanco.Provider>
  );
};
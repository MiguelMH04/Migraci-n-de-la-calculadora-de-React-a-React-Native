import { useState, useRef, useReducer } from 'react';
import Pantalla from './Pantalla';
import Teclado from './Teclado';
import CalculadoraContext from '../CalculadoraContext';
import { estadoInicial, calculadoraReducer } from '../CalculadoraReducer';
import { StyleSheet, View} from 'react-native';

function Calculadora() {
  const [estado, dispatch] = useReducer(calculadoraReducer, estadoInicial);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const pantallaRef = useRef(null);

  const presionarTecla = (tecla) => {
    pantallaRef.current?.blur();

    if ('0123456789'.includes(tecla)) {
      setMostrarResultado(false);
      dispatch({ tipo: "PRESIONAR_NUMERO", numero: tecla });

    } else if ('+-*/'.includes(tecla)) {
      setMostrarResultado(false);
      dispatch({ tipo: "PRESIONAR_OPERADOR", operador: tecla });

    } else if (tecla === '=') {
      dispatch({ tipo: "CALCULAR_RESULTADO" });
      setMostrarResultado(true);
      pantallaRef.current?.focus();

    } else if (tecla === 'C') {
      setMostrarResultado(false);
      dispatch({ tipo: "LIMPIAR" });
    }
  };

  return (
    <CalculadoraContext.Provider value={{ 
        estado: estado.valorPantalla, 
        presionarTecla, 
        pantallaRef,
        mostrarResultado
    }}>
      <View style={styles.calculadora}>
        <Pantalla />
        <Teclado />
      </View>
    </CalculadoraContext.Provider>
  );
}

const styles = StyleSheet.create({
  calculadora: {
    margin: 20,
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
  }
});

export default Calculadora;
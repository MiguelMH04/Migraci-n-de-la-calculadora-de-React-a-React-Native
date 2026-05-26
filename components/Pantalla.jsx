import { useContext, useState } from "react";
import CalculadoraContext from '../CalculadoraContext';
import {StyleSheet, TextInput} from 'react-native';

function Pantalla(){
    const [enfocado, setEnfocado] = useState(false);
    const { estado, pantallaRef, mostrarResultado } = useContext(CalculadoraContext);

    return(
        <TextInput 
            style={[
                styles.base,
                enfocado && styles.enfocado,
                mostrarResultado && styles.resultado 
            ]} 
            value={estado} 
            editable={true}
            caretHidden={true}
            ref={pantallaRef} 
            readOnly 
            onFocus={() => setEnfocado(true)} 
            onBlur={() => setEnfocado(false)} 
        />
    )
}

const styles = StyleSheet.create({
    base: {
        paddingVertical: 30,
        paddingHorizontal: 20,
        marginBottom: 10,
        textAlign: 'right',
        fontSize: 30,
    },
    enfocado: {
        borderWidth: 2,
        borderColor: '#007BFF',
    },
    resultado: {
        backgroundColor: '#2c7d46', 
        borderWidth: 2,
        borderColor: '#1a5c30',
    }
});

export default Pantalla;
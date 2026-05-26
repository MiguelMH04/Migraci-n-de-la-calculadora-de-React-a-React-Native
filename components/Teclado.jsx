import { useContext, useState } from "react";
import CalculadoraContext from '../CalculadoraContext';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

function Teclado() {
    const { presionarTecla } = useContext(CalculadoraContext);
    const [igualVerde, setIgualVerde] = useState(false);

    const teclas = [
        '1', '2', '3', '+',
        '4', '5', '6', '-',
        '7', '8', '9', '*',
        'C', '0', '=', '/'
    ];

    const handleTecla = (tecla) => {
        if (tecla === '=') {
            setIgualVerde(false);
        } else {
            setIgualVerde(false);
        }
        presionarTecla(tecla);
    };

    return (
        <View style={styles.teclado}>
            {teclas.map(tecla => (
                <TouchableOpacity
                    style={[
                        styles.boton,
                        tecla === '=' && igualVerde && { backgroundColor: 'green' }
                    ]}
                    key={tecla}
                    onPress={() => handleTecla(tecla)}>
                    <Text style={tecla === '=' && igualVerde ? { color: 'white' } : {}}>
                        {tecla}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    teclado: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    boton: {
        width: '22%',
        padding: 20,
        marginBottom: 10,
        alignItems: 'center',
        borderWidth: 1,
    }
});

export default Teclado;
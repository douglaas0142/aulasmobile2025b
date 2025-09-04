import { useState } from "react";
import { View, Text, StyleSheet, Button, TextInput } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';


export default function App() {
 
  const [resultado, setResultado] = useState(0);
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
 
  function somar(n1, n2){
    const n1Convertido = parseFloat(n1);
    const n2Convertido = parseFloat(n2);
    const soma = n1Convertido + n2Convertido;
    return soma;
  }

  function menos(n1, n2){
    const n1Convertido = parseFloat(n1);
    const n2Convertido = parseFloat(n2);
    const meno = n1Convertido - n2Convertido;
    return meno;
  }

  function multiplicar(n1, n2){
    const n1Convertido = parseFloat(n1);
    const n2Convertido = parseFloat(n2);
    const multiplica = n1Convertido * n2Convertido;
    return multiplica;
  }

  function dividir(n1,n2){
    const n1Convertido = parseFloat(n1);
    const n2Convertido = parseFloat(n2);

    if (n2Convertido===0){
      alert='Divisão por 0 não é permitido'
      return alert;
    }
    const divida = n1Convertido / n2Convertido;
    return divida;
  }

  function resetar(n1,n2){

  }

  return (
    <SafeAreaView style={estilos.areaSegura}>
      <Text>Número 1</Text>
      <TextInput
        style={estilos.campo}
        placeholder="Digite um número"
        keyboardType="numeric"
        onChangeText={setNum1}
        value={num1}
      />
      <Text>Número 2</Text>
      <TextInput
        style={estilos.campo}
        placeholder="Digite um número"
        keyboardType="numeric"
        onChangeText={setNum2}
        value={num2}
      />
      <View style={estilos.botoes}>
        <Button title=" + "onPress={() => setResultado(somar(num1, num2))}/>
        <Button title=" - "onPress={()=> setResultado(menos(num1,num2))}/>
        <Button title=" * "onPress={()=> setResultado(multiplicar(num1,num2))}/>
        <Button title=" / "onPress={()=> setResultado(dividir(num1,num2))}/>
      </View>
      <Text style={{fontSize: 40}}>Resultado: {resultado}</Text>

    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
 areaSegura: {
  flex: 1
 },
 campo: {
  borderWidth: 1,
  borderRadius: 10
 },
 botoes: {
  flexDirection: "row",
  justifyContent: "space-around",
  marginTop: 20
 }
});
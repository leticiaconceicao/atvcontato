import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function ContactForm({ onSave, editing, onCancel }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  useEffect(()=>{
    if (editing) {
      setNome(editing.nome || editing.NOME || '');
      setEmail(editing.email || editing.EMAIL || '');
      setTelefone(editing.telefone || editing.TELEFONE || '');
    } else {
      setNome(''); setEmail(''); setTelefone('');
    }
  }, [editing]);

  const submit = () => {
    if (!nome) return;
    const payload = { nome, email, telefone };
    onSave(payload);
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
      <TextInput placeholder="Telefone" value={telefone} onChangeText={setTelefone} style={styles.input} keyboardType="phone-pad" />
      <Button title={editing ? "Alterar" : "Salvar"} onPress={submit} />
      {editing ? <View style={{height:8}} /> : null}
      {editing ? <Button title="Cancelar" onPress={onCancel} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{marginBottom:12, borderWidth:1, borderColor:'#ddd', padding:8, borderRadius:6},
  input:{borderWidth:1, borderColor:'#ccc', padding:8, marginBottom:8, borderRadius:6}
});
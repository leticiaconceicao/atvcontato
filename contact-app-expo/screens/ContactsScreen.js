import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import axios from 'axios';
import ContactForm from '../components/ContactForm';
const BASE = 'http://localhost:3000/clientes';


export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [refreshFlag, setRefreshFlag] = useState(0);

  useEffect(() => {
    fetchContacts();
  }, [refreshFlag]);

  const fetchContacts = async () => {
    try {
      const res = await axios.get(BASE);
      // API returns array or object? ensure array
      const data = Array.isArray(res.data) ? res.data : (res.data.clientes || res.data);
      setContacts(data);
    } catch (err) {
      Alert.alert('Erro ao carregar contatos', err.message);
    }
  };

  const handleSave = async (contact) => {
    try {
      if (editing) {
        // PUT /clientes/{id}
        await axios.put(`${BASE}/${editing.id}`, contact);
        setEditing(null);
      } else {
        await axios.post(BASE, contact);
      }
      setRefreshFlag(f => f+1);
    } catch (err) {
      Alert.alert('Erro', err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE}/${id}`);
      setRefreshFlag(f => f+1);
    } catch (err) {
      Alert.alert('Erro ao excluir', err.message);
    }
  };

  const startEdit = (item) => {
    setEditing(item);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Contatos</Text>
      <ContactForm onSave={handleSave} editing={editing} onCancel={() => setEditing(null)} />
      <FlatList
        data={contacts}
        keyExtractor={(item)=> String(item.id || item.ID || item.id_cliente || item.codigo || item.CODIGO || Math.random())}
        renderItem={({item}) => (
          <View style={styles.item}>
            <View style={{flex:1}}>
              <Text style={styles.name}>{item.nome || item.NOME || item.Nome}</Text>
              <Text>{item.telefone || item.TELEFONE || item.telefone1}</Text>
              <Text>{item.email || item.EMAIL}</Text>
            </View>
            <View style={styles.buttons}>
              <Button title="Alterar" onPress={() => startEdit(item)} />
              <View style={{height:6}} />
              <Button title="Excluir" color="#cc0000" onPress={() => {
                //Alert.alert('Confirmar', 'Deseja excluir?', [
                handleDelete(item.id || item.ID || item.id_cliente || item.codigo || item.CODIGO)}
                //]);
              } />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:12},
  title:{fontSize:22, fontWeight:'bold', marginBottom:12, textAlign:'center'},
  item:{flexDirection:'row', padding:10, borderBottomWidth:1, borderColor:'#eee', alignItems:'center'},
  name:{fontWeight:'bold'},
  buttons:{width:120, justifyContent:'center'}
});
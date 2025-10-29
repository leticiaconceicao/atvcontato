import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

let app, auth;

// Função que inicializa o Firebase
export function initializeFirebase() {
  const firebaseConfig = {
    apiKey: "AIzaSyCh3EWFEgUKONu4xv-6dPqWNnfv8-kJFjM",
    authDomain: "atividade03-contatos.firebaseapp.com",
    projectId: "atividade03-contatos",
    storageBucket: "atividade03-contatos.firebasestorage.app",
    messagingSenderId: "450971990078",
    appId: "1:450971990078:web:0b53d40bb7185c2b0a796f"
  };

  // Inicializa o app e o auth
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
}

// Exporta o auth pra usar nas telas de Login e Cadastro
export function getAuthInstance() {
  return auth;
}

import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

import { Colores } from '@/constants/colores';
import { guardarPerfil, obtenerPerfil, validarPerfil } from '@/storage/perfil';

export default function PerfilScreen() {
  const [nombre, setNombre] = useState('');
  const [barrio, setBarrio] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensajeError, setMensajeError] = useState('');
  const [mensajeOk, setMensajeOk] = useState('');

  // Al abrir la pantalla: leer el perfil guardado en AsyncStorage
  useEffect(() => {
    async function cargarPerfil() {
      const perfil = await obtenerPerfil();
      setNombre(perfil.nombre);
      setBarrio(perfil.barrio);
      setCorreo(perfil.correo);
    }
    cargarPerfil();
  }, []);

  async function guardar() {
    const datos = { nombre, barrio, correo };
    const error = validarPerfil(datos);
    if (error) {
      setMensajeOk('');
      setMensajeError(error);
      return;
    }
    await guardarPerfil(datos);
    setMensajeError('');
    setMensajeOk('✓ Perfil guardado');
  }

  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenido}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={estilos.etiqueta}>Nombre</Text>
      <TextInput
        style={estilos.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Tu nombre"
        placeholderTextColor={Colores.textoSuave}
      />

      <Text style={estilos.etiqueta}>Barrio</Text>
      <TextInput
        style={estilos.input}
        value={barrio}
        onChangeText={setBarrio}
        placeholder="Ej. El Centro"
        placeholderTextColor={Colores.textoSuave}
      />

      <Text style={estilos.etiqueta}>Correo (opcional)</Text>
      <TextInput
        style={estilos.input}
        value={correo}
        onChangeText={setCorreo}
        placeholder="correo@ejemplo.com"
        placeholderTextColor={Colores.textoSuave}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}
      {mensajeOk !== '' && <Text style={estilos.ok}>{mensajeOk}</Text>}

      <Pressable style={estilos.boton} onPress={guardar}>
        <Text style={estilos.botonTexto}>Guardar perfil</Text>
      </Pressable>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: Colores.fondo },
  contenido: { padding: 16 },
  etiqueta: { fontWeight: '700', color: Colores.texto, marginTop: 12, marginBottom: 6 },
  input: {
    backgroundColor: Colores.tarjeta,
    borderColor: Colores.borde,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: Colores.texto,
  },
  error: { color: Colores.error, marginTop: 12 },
  ok: { color: Colores.exito, marginTop: 12, fontWeight: '700' },
  boton: {
    backgroundColor: Colores.primario,
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  botonTexto: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});

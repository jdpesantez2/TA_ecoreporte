import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import ReporteItem from '@/components/ReporteItem';
import { Colores } from '@/constants/colores';
import {
  CATEGORIAS,
  type Categoria,
  type Reporte,
  cambiarResuelto,
  crearReporte,
  eliminarReporte,
  listarReportes,
  listarReportesPorCategoria,
  validarReporte,
} from '@/db/reportes';

export default function ReportesScreen() {
  const db = useSQLiteContext();

  // Estado = lo que se MUESTRA. La base de datos = lo que se RECUERDA.
  const [reportes, setReportes] = useState<Reporte[]>([]);
  const [titulo, setTitulo] = useState('');
  const [barrio, setBarrio] = useState('');
  const [categoria, setCategoria] = useState<Categoria>('Basura');
  const [mensajeError, setMensajeError] = useState('');
  // Filtro de la lista: 'Todas' o una categoría concreta
  const [filtro, setFiltro] = useState<Categoria | 'Todas'>('Todas');

  const cargar = useCallback(async () => {
    // Si hay filtro se usa WHERE categoria = ?; si no, se listan todos
    const lista =
      filtro === 'Todas'
        ? await listarReportes(db)
        : await listarReportesPorCategoria(db, filtro);
    setReportes(lista);
  }, [db, filtro]);

  // Recarga la lista cada vez que la pestaña recibe el foco
  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  async function guardar() {
    const datos = { titulo, categoria, barrio };
    const error = validarReporte(datos);
    if (error) {
      setMensajeError(error);
      return;
    }
    setMensajeError('');
    await crearReporte(db, datos); // 1. guardar en el disco
    setTitulo('');
    await cargar(); // 2. refrescar el estado
  }

  async function alternar(r: Reporte) {
    await cambiarResuelto(db, r.id, r.resuelto === 0);
    await cargar();
  }

  async function eliminar(r: Reporte) {
    await eliminarReporte(db, r.id);
    await cargar();
  }

  const formulario = (
    <View style={estilos.formulario}>
      <Text style={estilos.etiqueta}>¿Qué problema ambiental viste?</Text>
      <TextInput
        style={estilos.input}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Ej. Basura acumulada en la esquina"
        placeholderTextColor={Colores.textoSuave}
      />

      <Text style={estilos.etiqueta}>Barrio</Text>
      <TextInput
        style={estilos.input}
        value={barrio}
        onChangeText={setBarrio}
        placeholder="Ej. El Vergel"
        placeholderTextColor={Colores.textoSuave}
      />

      <Text style={estilos.etiqueta}>Categoría</Text>
      <View style={estilos.chips}>
        {CATEGORIAS.map((c) => {
          const activa = c === categoria;
          return (
            <Pressable
              key={c}
              onPress={() => setCategoria(c)}
              style={[estilos.chip, activa && estilos.chipActivo]}
            >
              <Text style={[estilos.chipTexto, activa && estilos.chipTextoActivo]}>{c}</Text>
            </Pressable>
          );
        })}
      </View>

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      <Pressable style={estilos.boton} onPress={guardar}>
        <Text style={estilos.botonTexto}>Guardar reporte</Text>
      </Pressable>

      <Text style={estilos.subtitulo}>Reportes ({reportes.length})</Text>

      <Text style={estilos.etiqueta}>Filtrar por categoría</Text>
      <View style={estilos.chips}>
        {(['Todas', ...CATEGORIAS] as const).map((c) => {
          const activo = c === filtro;
          return (
            <Pressable
              key={c}
              accessibilityLabel={`Filtrar por ${c}`}
              onPress={() => setFiltro(c)}
              style={[estilos.chip, activo && estilos.chipActivo]}
            >
              <Text style={[estilos.chipTexto, activo && estilos.chipTextoActivo]}>{c}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  return (
    <FlatList
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenido}
      data={reportes}
      keyExtractor={(r) => String(r.id)}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={formulario}
      ListEmptyComponent={
        <Text style={estilos.vacio}>
          {filtro === 'Todas'
            ? 'Aún no hay reportes. ¡Crea el primero!'
            : `No hay reportes de la categoría ${filtro}.`}
        </Text>
      }
      renderItem={({ item }) => (
        <ReporteItem reporte={item} onAlternar={alternar} onEliminar={eliminar} />
      )}
    />
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: Colores.fondo },
  contenido: { padding: 16 },
  formulario: { marginBottom: 8 },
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
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colores.borde,
    backgroundColor: Colores.tarjeta,
  },
  chipActivo: { backgroundColor: Colores.primario, borderColor: Colores.primario },
  chipTexto: { color: Colores.texto },
  chipTextoActivo: { color: '#FFFFFF', fontWeight: '700' },
  error: { color: Colores.error, marginTop: 12 },
  boton: {
    backgroundColor: Colores.primario,
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  botonTexto: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  subtitulo: { fontSize: 18, fontWeight: '700', color: Colores.texto, marginTop: 24, marginBottom: 10 },
  vacio: { color: Colores.textoSuave, textAlign: 'center', marginTop: 16 },
});

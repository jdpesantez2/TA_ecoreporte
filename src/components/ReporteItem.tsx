import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colores } from '@/constants/colores';
import type { Reporte } from '@/db/reportes';

const ICONOS: Record<string, string> = {
  Basura: '🗑️',
  Agua: '💧',
  Aire: '🌫️',
  Ruido: '🔊',
  Otro: '🌿',
};

type Props = {
  reporte: Reporte;
  onAlternar: (reporte: Reporte) => void;
  onEliminar: (reporte: Reporte) => void;
};

export default function ReporteItem({ reporte, onAlternar, onEliminar }: Props) {
  const resuelto = reporte.resuelto === 1;

  return (
    <View style={[estilos.tarjeta, resuelto && estilos.tarjetaResuelta]}>
      <Text style={estilos.icono}>{ICONOS[reporte.categoria] ?? '🌿'}</Text>

      <View style={estilos.info}>
        <Text style={[estilos.titulo, resuelto && estilos.tachado]}>{reporte.titulo}</Text>
        <Text style={estilos.detalle}>
          {reporte.categoria} · {reporte.barrio}
        </Text>
      </View>

      <Pressable
        accessibilityLabel={resuelto ? 'Marcar como pendiente' : 'Marcar como resuelto'}
        onPress={() => onAlternar(reporte)}
        style={[estilos.boton, { backgroundColor: Colores.exito }]}
      >
        <Text style={estilos.botonTexto}>✓</Text>
      </Pressable>

      <Pressable
        accessibilityLabel="Eliminar reporte"
        onPress={() => onEliminar(reporte)}
        style={[estilos.boton, { backgroundColor: Colores.error }]}
      >
        <Text style={estilos.botonTexto}>✕</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colores.tarjeta,
    borderColor: Colores.borde,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    gap: 10,
  },
  tarjetaResuelta: { opacity: 0.6 },
  icono: { fontSize: 28 },
  info: { flex: 1 },
  titulo: { fontSize: 16, fontWeight: '700', color: Colores.texto },
  tachado: { textDecorationLine: 'line-through', color: Colores.textoSuave },
  detalle: { fontSize: 13, color: Colores.textoSuave, marginTop: 2 },
  boton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonTexto: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});

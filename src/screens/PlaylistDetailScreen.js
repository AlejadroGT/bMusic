import { useMemo } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PlayListDetailScreen({ navigation, route }) {
  const { listId, titleList, mySongs } = route.params || {};
  const songs = useMemo(() => (Array.isArray(mySongs) ? mySongs : []), [mySongs]);

  if (!songs.length) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No hay canciones 😕</Text>
        <Text style={styles.emptyText}>La playlist seleccionada aún no tiene contenido.</Text>
        <View style={{ marginTop: 12 }}>
          <Button title="Regresar a Perfil" onPress={() => navigation.navigate('Perfil')} />
        </View>
      </View>
    );
  }

  const onPlay = (track) => Alert.alert('Reproduciendo', `🎵 ${track.valSong}`);

  const renderItem = ({ item, index }) => (
    <TouchableOpacity style={styles.card} onPress={() => onPlay(item)}>
      <View style={styles.bullet}>
        <Text style={styles.bulletText}>{index + 1}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.songTitle} numberOfLines={1}>{item.valSong}</Text>
        <Text style={styles.songSubtitle} numberOfLines={1}>{item.artist || 'Artista desconocido'}</Text>
      </View>
      <Text style={styles.duration}>{item.duration || '3:30'}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={songs}
        renderItem={renderItem}
        // 🔧 CLAVE: siempre única aunque idSong se repita o falte
        keyExtractor={(item, index) => `${item.idSong ?? 'noid'}-${index}`}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ padding: 16 }}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{titleList || 'Playlist'}</Text>
            <Text style={styles.headerMeta}>{songs.length} canciones • ID {listId}</Text>
          </View>
        }
      />

      <View style={styles.bottomBar}>
        <Button title="Regresar a Perfil" onPress={() => navigation.navigate('Perfil')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F1A' },
  header: { marginBottom: 8, paddingVertical: 8 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '800' },
  headerMeta: { color: '#9BA3B4', marginTop: 4 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#151B2E', padding: 14, borderRadius: 12 },
  bullet: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#233058', marginRight: 12 },
  bulletText: { color: '#C9D2EE', fontWeight: '700' },
  songTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  songSubtitle: { color: '#ABB3C7', fontSize: 13, marginTop: 2 },
  duration: { color: '#94A0BE', marginLeft: 10, fontVariant: ['tabular-nums'] },
  separator: { height: 10 },
  bottomBar: { padding: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#232A43', backgroundColor: '#0B0F1A' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: '#FFFFFF' },
  emptyText: { marginTop: 8, color: '#999999' },
});

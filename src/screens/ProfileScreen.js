import { useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function ProfileScreen({ navigation }) {
  const nombre = 'Diego Tobar';
  const nameDefault = 'Alejandro Garcia';
  const correo = 'aletobar44@gmail.com';
  const [myName, setMyName] = useState(nameDefault);

  const seguidores = 150;
  const siguiendo = 25;

  const myPlaylist = useMemo(
    () => [
      {
        id: 1,
        valor: 'Música Pop',
        canciones: [
          { idSong: 'p1', valSong: 'Rolling in the Deep', artist: 'Adele', duration: '3:12' },
          { idSong: 'p2', valSong: 'The Lazy Song', artist: 'Bruno Mars', duration: '3:44' },
          { idSong: 'p3', valSong: 'Stressed Out', artist: 'Twenty One Pilots', duration: '2:58' },
          { idSong: 'p4', valSong: 'Circles', artist: 'Post Malone', duration: '3:27' },
        ],
      },
      {
        id: 2,
        valor: 'Rock Music',
        canciones: [
          { idSong: 'r1', valSong: 'Toxicity', artist: 'SOAD', duration: '3:39' },
          { idSong: 'r2', valSong: 'B.Y.O.B.', artist: 'SOAD', duration: '4:15' },
          { idSong: 'r3', valSong: 'I Was Made for Lovin’ You', artist: 'KISS', duration: '4:30' },
          { idSong: 'r4', valSong: 'Dark Necessities', artist: 'RHCP', duration: '5:03' },
        ],
      },
      { id: 3, valor: 'Música para los domingos', canciones: [] },
      { id: 4, valor: 'Música para programar', canciones: [] },
      { id: 5, valor: 'Sport Music', canciones: [] },
      { id: 6, valor: 'Chill Vibes', canciones: [] },
      { id: 7, valor: 'Indie Mix', canciones: [] },
      { id: 8, valor: 'Focus Deep', canciones: [] },
      { id: 9, valor: 'House Essentials', canciones: [] },
      { id: 10, valor: 'Latin Hits', canciones: [] },
    ],
    []
  );

  const toggleName = () => setMyName((prev) => (prev === nameDefault ? nombre : nameDefault));

  const goToDetails = (id, valor, canciones) => {
    navigation.navigate('DetallePlayList', {
      listId: id,
      titleList: valor,
      mySongs: canciones,
    });
  };

  const renderPlaylist = ({ item }) => {
    const count = item.canciones?.length ?? 0;
    return (
      <TouchableOpacity
        style={styles.playlistCard}
        onPress={() => goToDetails(item.id, item.valor, item.canciones)}
      >
        <View style={styles.playlistThumb} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.playlistTitle} numberOfLines={1}>
            {item.valor}
          </Text>
          <Text style={styles.playlistMeta}>{count} {count === 1 ? 'canción' : 'canciones'}</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.appTitle}>bMusic</Text>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <View style={styles.avatarBorder}>
            <Image
              source={require('./../../assets/images/alejandro.jpeg')}
              style={styles.avatar}
            />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{myName}</Text>
            <Text style={styles.correo}>{correo}</Text>
            <Text style={styles.stats}>
              <Text style={styles.statsNumber}>{seguidores}</Text> Seguidores
              {' · '}
              <Text style={styles.statsNumber}>{siguiendo}</Text> Siguiendo
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={toggleName} style={styles.editBtn}>
          <Text style={styles.editText}>Editar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={myPlaylist}
        renderItem={renderPlaylist}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, paddingBottom: 28 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Mis Playlists</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F1A' },
  appTitle: { marginTop: 8, marginLeft: 16, alignSelf: 'flex-start', fontWeight: '800', fontSize: 28, color: '#19A05A' },

  card: {
    backgroundColor: '#111832',
    marginTop: 16,
    alignSelf: 'center',
    width: width * 0.92,
    borderRadius: 16,
    elevation: 6,
    padding: 14,
  },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  avatarBorder: { borderWidth: 2, borderRadius: 60, overflow: 'hidden', borderColor: '#2D3D70' },
  avatar: { height: 100, width: 100 },
  profileInfo: { marginLeft: 12, flex: 1, justifyContent: 'center' },
  name: { color: '#FFFFFF', fontWeight: '800', fontSize: 26 },
  correo: {color: '#FFFFFF',fontSize: 12, marginTop: 5},
  stats: { color: '#A7B0C8', marginTop: 4 },
  statsNumber: { color: 'tomato', fontWeight: '800' },

  editBtn: {
    backgroundColor: '#2E64E5',
    marginTop: 14,
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  editText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },

  sectionTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginBottom: 12 },
  playlistCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151B2E',
    padding: 14,
    borderRadius: 12,
  },
  playlistThumb: { width: 54, height: 54, borderRadius: 8, backgroundColor: '#233058' },
  playlistTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  playlistMeta: { color: '#97A2BE', marginTop: 2 },
  chevron: { color: '#97A2BE', fontSize: 28, marginLeft: 8 },
});

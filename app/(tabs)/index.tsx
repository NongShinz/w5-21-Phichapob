import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Snack = {
  snackName: string;
  snackPrice: string;
}

export default function Home() {
  const [allSnack, setAllSnack] = useState<Snack[]>([])


  useEffect(() => {
    loadSnack()
  }, [])


  async function loadSnack() {
    const data = await AsyncStorage.getItem("snack")
    if (data != null) {
      setAllSnack(JSON.parse(data))
    }
  }


  async function removeSnack(index: number) {
    const newSnack = allSnack.filter((_, i) => i !== index)
    setAllSnack(newSnack)
    await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍿 รายการอาหาร</Text>

      <FlatList
        data={allSnack}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>ชื่อ</Text>
              <Text style={styles.value}>{item.snackName}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>ราคา</Text>
              <Text style={styles.price}>{item.snackPrice} บาท</Text>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removeSnack(index)}
            >
              <Text style={styles.deleteText}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  label: {
    color: "#666",
    fontSize: 14,
  },
  value: {
    fontSize: 16,
    fontWeight: "500",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  deleteBtn: {
    marginTop: 10,
    backgroundColor: "#FFE5E5",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteText: {
    color: "#D32F2F",
    fontWeight: "bold",
  },
});
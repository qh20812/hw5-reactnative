import { useThemeColor } from "@/hooks/use-theme-color";
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

const messages = [
  {
    id: 1,
    title: "Xin chào",
    description: "Bạn khỏe không?",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
  {
    id: 2,
    title: "Họp nhóm",
    description: "Ngày mai mình gặp nhau nhé",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
  {
    id: 3,
    title: "Bài tập",
    description: "Đừng quên nộp bài hôm nay",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
];

export default function MessagesScreen() {
  const backgroundColor = useThemeColor({}, "background");
  const textColor = useThemeColor({}, "text");
  const tintColor = useThemeColor({}, "tint");

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.header, { color: textColor }]}>Messages</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.item,
              { backgroundColor, borderBottomColor: tintColor },
            ]}
          >
            <Image source={item.image} style={styles.image} />
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: textColor }]}>
                {item.title}
              </Text>
              <Text
                style={[styles.description, { color: textColor, opacity: 0.7 }]}
              >
                {item.description}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  item: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    borderBottomWidth: 1,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
  },
});

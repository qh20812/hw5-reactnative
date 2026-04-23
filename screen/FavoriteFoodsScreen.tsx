import { useThemeColor } from "@/hooks/use-theme-color";
import React, { useState } from "react";
import {
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import {
    GestureHandlerRootView,
    Swipeable,
} from "react-native-gesture-handler";

type Food = {
  id: string;
  name: string;
  description: string;
  image: any;
};

const initialFoods: Food[] = [
  {
    id: "1",
    name: "Phở",
    description: "Phở bò truyền thống Hà Nội thơm ngon đậm đà",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
  {
    id: "2",
    name: "Bánh mì",
    description: "Bánh mì kẹp thịt giòn rụm đặc trưng Việt Nam",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
  {
    id: "3",
    name: "Cơm tấm",
    description: "Cơm tấm sườn bì chả đặc sản Sài Gòn",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
  {
    id: "4",
    name: "Bún bò",
    description: "Bún bò Huế cay nồng đậm đà hấp dẫn",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
  {
    id: "5",
    name: "Gỏi cuốn",
    description: "Gỏi cuốn tôm thịt tươi mát thanh đạm",
    image: require("@/assets/images/0-Images/mario.jpg"),
  },
];

function ItemSeparator() {
  return <View style={styles.separator} />;
}

export default function FavoriteFoodsScreen() {
  const [foods, setFoods] = useState<Food[]>(initialFoods);
  const [refreshing, setRefreshing] = useState(false);

  const backgroundColor = useThemeColor({}, "background");
  const textColor = useThemeColor({}, "text");
  const tintColor = useThemeColor({}, "tint");

  const handleDelete = (id: string) => {
    setFoods((prev) => prev.filter((f) => f.id !== id));
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setFoods(initialFoods);
      setRefreshing(false);
    }, 1500);
  };

  const renderRightActions = (id: string) => (
    <TouchableOpacity
      style={[styles.deleteButton, { backgroundColor: "red" }]}
      onPress={() => handleDelete(id)}
    >
      <Text style={styles.deleteText}>Xóa</Text>
    </TouchableOpacity>
  );

  return (
    <GestureHandlerRootView style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.header, { color: textColor }]}>Favorite Foods</Text>
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        renderItem={({ item }) => (
          <Swipeable renderRightActions={() => renderRightActions(item.id)}>
            <TouchableOpacity
              style={[styles.item, { backgroundColor }]}
              onPress={() => console.log("Đã chọn", item.name)}
            >
              <Image source={item.image} style={styles.image} />
              <View style={styles.textContainer}>
                <Text style={[styles.name, { color: textColor }]}>
                  {item.name}
                </Text>
                <Text
                  style={[
                    styles.description,
                    { color: textColor, opacity: 0.7 },
                  ]}
                >
                  {item.description}
                </Text>
              </View>
            </TouchableOpacity>
          </Swipeable>
        )}
      />
    </GestureHandlerRootView>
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
    alignItems: "center",
    padding: 16,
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
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
  },
  separator: {
    height: 1,
    backgroundColor: "#ddd",
    marginLeft: 102,
    marginRight: 16,
  },
  deleteButton: {
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    borderRadius: 8,
    marginVertical: 8,
    marginRight: 16,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});

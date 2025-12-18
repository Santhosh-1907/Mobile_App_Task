import { Text, View } from "react-native";
import { Post } from "../types/post";

export default function PostItem({ post }: { post: Post }) {
  return (
    <View style={{ padding: 14, borderRadius: 16, backgroundColor: "white", borderWidth: 1, borderColor: "#E2E8F0", marginBottom: 12 }}>
      <Text style={{ fontWeight: "900", fontSize: 14, marginBottom: 8 }} numberOfLines={2}>
        {post.title}
      </Text>
      <Text style={{ color: "#475569" }} numberOfLines={3}>
        {post.body}
      </Text>
    </View>
  );
}

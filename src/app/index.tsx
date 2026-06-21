import { Button } from "heroui-native";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background">
      <Text className="text-foreground text-lg font-semibold">
        HeroUI Native funcionando 🎉
      </Text>
      <Button onPress={() => console.log("Pressed!")}>Empezar</Button>
    </View>
  );
}

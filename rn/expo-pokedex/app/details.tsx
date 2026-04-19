import { Stack } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { ScrollView, StyleSheet } from "react-native";

export default function Details() {
  const params = useLocalSearchParams();
  console.log(params);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: params.name as string,
        }}
      />
      <ScrollView
        contentContainerStyle={{
          gap: 16,
          padding: 16,
        }}
      ></ScrollView>
    </>
  );
}

const styles = StyleSheet.create({});

import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { router } from "expo-router";

const BottomLink = ({ linkName, link }: { linkName: string; link: string }) => {
  return (
    <View className="absolute bottom-0 left-0 right-0">
      <View className="rounded-t-3xl bg-white p-6 dark:bg-n6">
        <Pressable onPress={() => router.push(link as any)}>
          <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
            {linkName}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default BottomLink;

const styles = StyleSheet.create({});

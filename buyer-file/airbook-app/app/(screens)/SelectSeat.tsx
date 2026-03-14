import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { router } from "expo-router";
import { EvilIcons } from "@expo/vector-icons";
import illus from "@/assets/images/select-seat-ellipse.png";

const SelectSeat = () => {
  return (
    <View className=" min-h-full bg-b50 dark:bg-n50 pt-14 ">
      <ScrollView className="px-6">
        <View className="flex-row justify-start items-center gap-x-6  ">
          <Pressable onPress={() => router.back()}>
            <Text className="bg-p1 rounded-full flex-row justify-center items-center w-8 h-8">
              <EvilIcons name="chevron-left" size={32} color="white" />
            </Text>
          </Pressable>

          <View className="  ">
            <Text
              className="text-[28px] "
              style={{ fontFamily: "Lato_700Bold" }}
            >
              Select Seat
            </Text>
          </View>
        </View>
        <View className="mt-8 flex-row items-center justify-between rounded-full bg-white p-5 dark:bg-n0">
          <View className="flex-row items-center justify-start gap-x-2">
            <Text className="w-4 h-4 rounded-sm bg-n40"></Text>
            <Text className="">Available</Text>
          </View>
          <View className="flex-row items-center justify-start gap-x-2">
            <Text className="w-4 h-4 rounded-sm bg-p1"></Text>
            <Text className="">Selected</Text>
          </View>
          <View className="flex-row items-center justify-start gap-x-2">
            <Text className="w-4 h-4 rounded-sm bg-black"></Text>
            <Text className="">Reserved</Text>
          </View>
        </View>
        <View className="pt-8 pb-24">
          <View className="relative rounded-t-full bg-b75 p-6 dark:bg-n0">
            <View className="absolute  left-0 right-0 top-4 flex-row justify-center items-center">
              <Image source={illus} className=" " />
            </View>

            <View className="flex-row items-center justify-between  pt-20 text-sm font-semibold">
              <View className="flex-row gap-x-5">
                <View className="">
                  <Text className="text-center">A</Text>
                  <View className="flex flex-col gap-y-2 pt-2">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <View
                        key={`${idx}`}
                        className="flex-row w-11 h-11 items-center justify-center rounded-md bg-white dark:border dark:border-n50 dark:bg-n0 "
                      >
                        <Text className="font-medium">{idx + 1} A</Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View className="">
                  <Text className="text-center">B</Text>
                  <View className="flex flex-col gap-y-2 pt-2 text-center">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <View
                        key={`${idx}`}
                        className="flex-row w-11 h-11 items-center justify-center rounded-md bg-white dark:border dark:border-n50 dark:bg-n0 "
                      >
                        <Text className="font-medium">{idx + 1} B</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
              <View className="flex flex-col gap-y-2 pt-6">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <View
                    key={`${idx}`}
                    className="flex-row w-11 h-11 items-center justify-center rounded-md "
                  >
                    <Text className=" text-center">{idx + 1}</Text>
                  </View>
                ))}
              </View>
              <View className="flex-row gap-x-5">
                <View className="text-center">
                  <Text className="text-center">C</Text>
                  <View className="flex flex-col gap-y-2 pt-2 text-center">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <View
                        key={`${idx}`}
                        className="flex-row w-11 h-11 items-center justify-center rounded-md bg-white dark:border dark:border-n50 dark:bg-n0 "
                      >
                        <Text className="font-medium">{idx + 1} C</Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View className="text-center">
                  <Text className="text-center">D</Text>
                  <View className="flex flex-col gap-y-2 pt-2 text-center">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <View
                        key={`${idx}`}
                        className="flex-row w-11 h-11 items-center justify-center rounded-md bg-white dark:border dark:border-n50 dark:bg-n0 "
                      >
                        <Text className="font-medium">{idx + 1} D</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className=" absolute bottom-0 left-0 right-0">
        <View className="flex-row items-center justify-between rounded-t-3xl bg-white p-6 dark:bg-n6">
          <Pressable
            className="flex-1"
            onPress={() => router.push("/FillInDetails" as any)}
          >
            <Text className="block  rounded-lg bg-p1 py-3 text-center font-semibold text-white">
              Continue
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default SelectSeat;

const styles = StyleSheet.create({});

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import SearchBox from "@/components/ui/SearchBox";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { countryData } from "@/constants/data";
import MaterialSymbolsAdd from "@/assets/icons/MaterialSymbolsAdd";
import { router } from "expo-router";
import { useColorScheme } from "nativewind";

const CustomizeTrip = () => {
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full h-[250px]" />
          </View>
          <PageTitle pageName="Customize Trip" />
        </View>
        <View className=" px-6 pt-3 ">
          <SearchBox />
        </View>
        <View className="pt-20 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Create your perfect journey by personalizing every detail of your
            trip to match your preferences.
          </Text>

          <View className="pt-7">
            <Text className="text-xl font-semibold dark:text-white">
              You might like...
            </Text>
            <View className="flex-row flex-wrap items-center justify-start gap-2 pt-4 ">
              {countryData.map(({ id, img, name }) => (
                <View
                  key={id}
                  className="flex-row items-center justify-start rounded-full border border-n0 p-1 dark:border-n500"
                >
                  <Image source={img} />
                  <Text className="text-sm font-semibold pl-2 pr-2 dark:text-white">
                    {name}
                  </Text>
                  <View className="pr-2">
                    <MaterialSymbolsAdd
                      color={colorScheme === "dark" ? "#fff" : "#000"}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
      <View className=" absolute bottom-0 left-0 right-0">
        <View className="rounded-t-3xl bg-white p-6 dark:bg-n6 flex-row justify-between items-center gap-x-2">
          <Pressable
            className="flex-1"
            onPress={() => router.push("/FlyYourWay" as any)}
          >
            <Text className="border border-p1 py-3 text-center font-semibold dark:bg-n75 dark:text-white rounded-lg">
              Skip
            </Text>
          </Pressable>
          <Pressable
            className="flex-1"
            onPress={() => router.push("/FlyYourWay" as any)}
          >
            <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
              Continue
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default CustomizeTrip;

const styles = StyleSheet.create({});

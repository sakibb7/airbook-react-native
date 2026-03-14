import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import SearchBox from "@/components/ui/SearchBox";
import { router } from "expo-router";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { airlinesData } from "@/constants/data";
import MaterialSymbolsCheckCircleOutlineRounded from "@/assets/icons/MaterialSymbolsCheckCircleOutlineRounded";
import { useColorScheme } from "nativewind";

const FlyYourWay = () => {
  const [selectAirlines, setSelectAirlines] = useState<number>();
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full h-[250px]" />
          </View>
          <PageTitle pageName="Fly Your Way" />
        </View>
        <View className=" px-6 pt-3 ">
          <SearchBox />
        </View>
        <View className="pt-20 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Experience the freedom to explore the world. Choose your
            destinations and fly your way with us!
          </Text>

          <View className="pb-32 pt-4">
            <Text className="text-xl font-semibold dark:text-white">
              Select Airline
            </Text>

            <View className=" flex flex-col gap-y-2 pt-4 font-semibold text-n400 dark:text-n500">
              {airlinesData.map(({ id, logo, name }) => (
                <Pressable
                  onPress={() => setSelectAirlines(id)}
                  key={id}
                  className={`flex flex-row items-center border border-transparent justify-between rounded-full bg-white p-2 dark:bg-n0 ${
                    selectAirlines === id && " border-p1"
                  }`}
                >
                  <View className="flex-row items-center justify-start gap-3 ">
                    <Image source={logo} />
                    <Text className="font-medium dark:text-white">{name}</Text>
                  </View>
                  <View className="pr-2">
                    <MaterialSymbolsCheckCircleOutlineRounded
                      color={
                        selectAirlines === id
                          ? "#613bff"
                          : colorScheme === "dark"
                          ? "#fff"
                          : "#888888"
                      }
                    />
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
      <View className=" absolute bottom-0 left-0 right-0">
        <View className="rounded-t-3xl bg-white p-6 dark:bg-n6 flex-row justify-between items-center gap-x-2">
          <Pressable
            className="flex-1"
            onPress={() => router.push("/TermsConditions" as any)}
          >
            <Text className="border border-p1 py-3 text-center font-semibold dark:bg-n75 dark:text-white rounded-lg">
              Skip
            </Text>
          </Pressable>
          <Pressable
            className="flex-1"
            onPress={() => router.push("/TermsConditions" as any)}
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

export default FlyYourWay;

const styles = StyleSheet.create({});

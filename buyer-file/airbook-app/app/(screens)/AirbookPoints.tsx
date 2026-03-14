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
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import { PhScan } from "@/assets/icons/Scan";
import { points } from "@/constants/data";
import { router } from "expo-router";

const AirbookPoints = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Airbook Points" />
        </View>
        <View className="relative mt-20 mx-6 rounded-3xl border border-dashed border-white bg-b200 py-5 px-3">
          <Pressable
            onPress={() => router.push("AirbookRewards" as any)}
            className="absolute right-3 top-3 text-xl z-10 "
          >
            <PhScan color="white" size="24px" />
          </Pressable>
          <View className="flex items-center justify-between gap-8 text-white">
            <View>
              <Text className="text-[13px] text-white">
                Total AirBook Points
              </Text>
              <Text className="pt-1 text-4xl font-bold text-white">$7,895</Text>
              <Text className="pt-3 text-[13px] text-white">
                Enjoy $50 off your first booking! Use code at checkout. Limited
                time offer, so book now!
              </Text>
            </View>
          </View>
        </View>
        <View className="mt-8 px-6 pb-10">
          <View className="flex-row items-center justify-between border-b border-dashed border-n100 pb-4 dark:border-n70">
            <Text className="text-xl font-semibold dark:text-white">
              Points History
            </Text>
            <Text
              onPress={() => router.push("/PointsHistory" as any)}
              className="text-sm text-p1 underline"
            >
              View All
            </Text>
          </View>

          <View className="mt-4 flex flex-col gap-y-4 text-sm pt-4">
            {points.map((point) => (
              <View
                key={point.id}
                className="flex-row items-center justify-between"
              >
                <View className="">
                  <Text className="text-base font-semibold dark:text-white">
                    {point.description}
                  </Text>
                  <Text className="pt-1 text-xs dark:text-n500">
                    {point.date} <Text className="px-1 text-p1">•</Text>{" "}
                    {point.time}
                  </Text>
                </View>
                <Text className="text-sm font-semibold dark:text-white">
                  {point.amount}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AirbookPoints;

const styles = StyleSheet.create({});

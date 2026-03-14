import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import { points } from "@/constants/data";

const PointsHistory = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Airbook Points" />
        </View>
        <View className="mt-20 px-6 pb-10">
          <View className="flex-row items-center justify-between border-b border-dashed border-n100 pb-4 dark:border-n70">
            <Text className="text-xl font-semibold dark:text-white">
              Points History
            </Text>
          </View>

          <View className=" flex flex-col gap-y-4 text-sm pt-4">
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

export default PointsHistory;

const styles = StyleSheet.create({});

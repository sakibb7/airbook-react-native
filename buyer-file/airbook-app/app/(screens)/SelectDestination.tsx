import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import SearchBox from "@/components/ui/SearchBox";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import { PhMapPin } from "@/assets/icons/MapPin";
import { flightData } from "@/constants/data";

const SelectDestination = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View>
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full h-[250px]" />
          </View>
          <PageTitle pageName="Select Origin" />
        </View>
        <View className=" px-6 pt-3 ">
          <SearchBox />
        </View>
        <View className="pt-16 px-6">
          <Text className="pt-7 text-xl font-semibold dark:text-white">
            Select Airline
          </Text>
          <View className="flex flex-col gap-y-4 pt-5">
            {flightData.map(({ id, from, airline }) => (
              <View
                key={`${id}`}
                className={`flex-row items-center justify-between ${
                  flightData.length !== id
                    ? "border-b border-dashed border-n100 pb-4 dark:border-n70"
                    : ""
                }`}
              >
                <View className="flex-row items-center justify-start gap-3">
                  <View className="flex items-center justify-center rounded-full bg-white p-2 dark:bg-n0 ">
                    <PhMapPin color="#613bff" size="16px" type="fill" />
                  </View>
                  <View className="">
                    <Text className="font-semibold dark:text-white">
                      {from}
                    </Text>
                    <Text className="text-sm text-n400 dark:text-n500">
                      {airline}
                    </Text>
                  </View>
                </View>
                <View className="text-xl text-n100 dark:text-white">
                  <PhCaretRight size="20px" color="#a6a6a6" />
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SelectDestination;

const styles = StyleSheet.create({});

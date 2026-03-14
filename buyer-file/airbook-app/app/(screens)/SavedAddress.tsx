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
import { PhPlus } from "@/assets/icons/Plus";
import { router } from "expo-router";
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import { PhShareNetwork } from "@/assets/icons/ShareNetwork";
import { PhMapPin } from "@/assets/icons/MapPin";

const SavedAddress = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle
            pageName="Saved Address"
            isRightIcon={true}
            link="/AddNewAddress"
          >
            <PhPlus color="white" size="16px" />
          </PageTitle>
        </View>
        <View className="pt-24 flex flex-col gap-y-3 px-6">
          <View className="rounded-2xl bg-white p-5 dark:bg-n0">
            <View className="mb-4 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Text className="mr-4 text-xl font-semibold dark:text-white">
                  Home
                </Text>
                <Text className="rounded-full bg-b50 px-3 py-1 text-xs font-semibold dark:bg-n50 dark:text-white">
                  Main Address
                </Text>
              </View>
              <View className="fle-row items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhShareNetwork color="#613bff" size="16px" />
              </View>
            </View>

            <View className="mb-3 border-y border-dashed border-n100 py-3 dark:border-n70">
              <View className="mb-2 text-[13px]">
                <Text className="font-semibold dark:text-white">
                  Jhon Smith
                  <Text className="">( +44 20 7890 1234 )</Text>
                </Text>
              </View>
              <Text className="pb-2 text-xs text-n400 dark:text-n500">
                14 Kensington Gardens Square, London, W2 4DJ
              </Text>

              <View className="flex-row items-center">
                <PhMapPin color="#613bff" size="16px" />
                <Text className="text-xs dark:text-white">
                  Pinpoint Already
                </Text>
              </View>
            </View>

            <Pressable>
              <Text className=" rounded-lg border border-p1 bg-white py-2 font-semibold  hover:bg-purple-600  dark:bg-n50 dark:text-white text-center">
                Change Address
              </Text>
            </Pressable>
          </View>
          <View className="rounded-2xl bg-white p-5 dark:bg-n0">
            <View className="mb-4 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Text className="mr-4 text-xl font-semibold dark:text-white">
                  Office
                </Text>
              </View>
              <View className="fle-row items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhShareNetwork color="#613bff" size="16px" />
              </View>
            </View>

            <View className="mb-3 border-y border-dashed border-n100 py-3 dark:border-n70">
              <View className="mb-2 text-[13px]">
                <Text className="font-semibold dark:text-white">
                  Jhon Smith
                  <Text className="">( +44 20 7890 1234 )</Text>
                </Text>
              </View>
              <Text className="pb-2 text-xs text-n400 dark:text-n500">
                14 Kensington Gardens Square, London, W2 4DJ
              </Text>

              <View className="flex-row items-center">
                <PhMapPin color="#613bff" size="16px" />
                <Text className="text-xs dark:text-white">
                  Pinpoint Already
                </Text>
              </View>
            </View>

            <Pressable>
              <Text className=" rounded-lg border border-p1 bg-white py-2 font-semibold  hover:bg-purple-600  dark:bg-n50 dark:text-white text-center">
                Change Address
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SavedAddress;

const styles = StyleSheet.create({});

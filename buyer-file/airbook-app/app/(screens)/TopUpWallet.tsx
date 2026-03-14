import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape2.png";
import BottomLink from "@/components/Buttons/BottomLink";

const TopUpWallet = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full  " />
          </View>
          <PageTitle pageName="Top Up Wallet" />
        </View>
        <View className="px-6 ">
          <View className="dark:bg-n5 mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-n50 bg-white px-5 py-7 dark:border-n400 dark:bg-n0">
            <View className="flex-row">
              <Text className="flex text-4xl font-bold dark:text-white">
                2,300,00|
              </Text>
              <Text className="-mt-3 block text-xl font-semibold text-p1">
                $
              </Text>
            </View>
            <Text className="pt-3 text-sm text-n400 dark:text-n500">
              Available Ballance
            </Text>
          </View>
        </View>
      </ScrollView>
      <BottomLink link="/PaymentMethod" linkName="Continue" />
    </View>
  );
};

export default TopUpWallet;

const styles = StyleSheet.create({});

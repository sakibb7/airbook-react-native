import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { transactions } from "@/constants/data";

const TransactionHistory = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Transaction History" />
        </View>
        <View className="mt-20 px-6">
          <View className="flex-row items-center justify-between border-b border-dashed border-n100 pb-4 dark:border-n70">
            <Text className="text-xl font-semibold dark:text-white">
              Transaction History
            </Text>
          </View>
          <View className="pt-4 flex flex-col text-sm gap-y-4">
            {transactions.map(
              ({ title, amount, date, time, paymentMethod }, idx) => (
                <View key={`${idx}`} className="">
                  <View className="flex-row items-center justify-between pb-1 ">
                    <Text className="text-sm font-semibold dark:text-white">
                      {title}
                    </Text>
                    <Text className="text-sm font-semibold dark:text-white">
                      {amount}
                    </Text>
                  </View>
                  <View className="flex-row items-center justify-between ">
                    <Text className="text-xs dark:text-n500">
                      {date} <Text className="px-1 text-p1 ">•</Text> {time}
                    </Text>
                    <Text className="text-xs dark:text-n500">
                      {paymentMethod}
                    </Text>
                  </View>
                </View>
              )
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default TransactionHistory;

const styles = StyleSheet.create({});

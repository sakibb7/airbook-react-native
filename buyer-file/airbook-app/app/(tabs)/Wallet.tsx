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
import topBgBackground from "@/assets/images/top-bg-shape2.png";
import walletImg from "@/assets/images/wallet-img.png";
import google from "@/assets/images/google.png";
import paypal from "@/assets/images/paypal.png";
import masterCard from "@/assets/images/master-card.png";
import card from "@/assets/images/card.png";
import { PhDownloadSimple } from "@/assets/icons/DownloadSimple";
import { transactions } from "@/constants/data";
import { router } from "expo-router";
import { useColorScheme } from "nativewind";

const Wallet = () => {
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full  " />
          </View>
          <PageTitle pageName="Wallet" hideBackBautton={true} />
        </View>
        <View className="relative z-10 px-6 pb-28 pt-6">
          <View className="w-full  rounded-3xl border border-dashed border-white bg-b200 p-5">
            <View className="flex-row items-center justify-between gap-x-8 ">
              <View>
                <Text className="text-2xl font-semibold text-white">
                  Jhon Smith
                </Text>
                <Text className="pt-7 text-[13px] text-white">
                  Your Balance
                </Text>
                <Text className="pt-1 text-4xl font-bold text-white">
                  $7,895
                </Text>
              </View>
              <View className="relative">
                <Image source={walletImg} />
              </View>
            </View>

            <View className="mt-4 flex-row items-end justify-between">
              <Pressable
                onPress={() => router.push("/TopUpWallet" as any)}
                className="flex-row items-center  rounded-full bg-white px-6 py-3  dark:bg-n50"
              >
                <Text className="font-semibold pr-2 dark:text-white">
                  Top Up
                </Text>
                <PhDownloadSimple
                  color={colorScheme === "dark" ? "#fff" : "#000"}
                  size="20px"
                />
              </Pressable>
              <View className="mt-4 flex-row items-center justify-between">
                <View className="flex-row gap-x-1">
                  <View className="flex w-10 h-10 items-center justify-center rounded-full bg-white dark:bg-n50">
                    <Image source={google} />
                  </View>
                  <View className="flex w-10 h-10 items-center justify-center rounded-full bg-white dark:bg-n50">
                    <Image source={paypal} />
                  </View>
                  <View className="flex w-10 h-10 items-center justify-center rounded-full bg-white dark:bg-n50">
                    <Image source={masterCard} />
                  </View>
                  <View className="flex w-10 h-10 items-center justify-center rounded-full bg-white dark:bg-n50">
                    <Image source={card} />
                  </View>
                </View>
              </View>
            </View>
          </View>
          <View className="mt-8">
            <View className="flex-row items-center justify-between border-b border-dashed border-n100 pb-4 dark:border-n70">
              <Text className="text-xl font-semibold dark:text-white">
                Transaction History
              </Text>
              <Pressable
                onPress={() => router.push("/TransactionHistory" as any)}
              >
                <Text className="text-sm text-p1 underline">View All</Text>
              </Pressable>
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
        </View>
      </ScrollView>
    </View>
  );
};

export default Wallet;

const styles = StyleSheet.create({});

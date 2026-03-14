import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import { PhGoogleLogo } from "@/assets/icons/Google";
import { PhAppleLogo } from "@/assets/icons/Apple";
import { PhTwitterLogo } from "@/assets/icons/Twitter";
import { PhFacebookLogo } from "@/assets/icons/Facebook";

const LinkedAccounts = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Linked Accounts" />
        </View>
        <View className="pt-24 px-6">
          <View className=" flex flex-col gap-y-2 rounded-2xl bg-white p-4 dark:bg-n0">
            <View className="flex-row items-center justify-between rounded-xl border-b border-n40 p-3 dark:border-n70">
              <View className="flex-row items-center justify-start gap-x-3 font-semibold dark:text-white">
                <View
                  className="flex-row items-center justify-center rounded-full bg-b50 p-2 
                 dark:bg-n50"
                >
                  <PhGoogleLogo color="#613bff" size="16px" />
                </View>
                <Text className="dark:text-white">Google</Text>
              </View>
              <Text className="text-n400 dark:text-n500 font-medium">
                Connected
              </Text>
            </View>
            <View className="flex-row items-center justify-between rounded-xl border-b border-n40 p-3 dark:border-n70">
              <View className="flex-row items-center justify-start gap-x-3 font-semibold dark:text-white">
                <View className="flex-row items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhAppleLogo color="#613bff" size="16px" />
                </View>
                <Text className="dark:text-white">Apple</Text>
              </View>
              <Text className="text-n400 dark:text-n500 font-medium">
                Connected
              </Text>
            </View>
            <View className="flex-row items-center justify-between rounded-xl border-b border-n40 p-3 dark:border-n70">
              <View className="flex-row items-center justify-start gap-x-3 font-semibold dark:text-white">
                <View className="flex-row items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhTwitterLogo color="#613bff" size="16px" />
                </View>
                <Text className="dark:text-white">Twitter</Text>
              </View>
              <Text className="text-p1 font-medium">Connect</Text>
            </View>
            <View className="flex-row items-center justify-between rounded-xl border-b border-n40 p-3 dark:border-n70">
              <View className="flex-row items-center justify-start gap-x-3 font-semibold dark:text-white">
                <View className="flex-row items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhFacebookLogo color="#613bff" size="16px" />
                </View>
                <Text className="dark:text-white">Facebook</Text>
              </View>
              <Text className="text-p1 font-medium">Connect</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default LinkedAccounts;

const styles = StyleSheet.create({});

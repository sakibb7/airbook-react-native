import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import CustomSwitch from "@/components/ui/CustomSwitch";

const settingsNames = [
  "Transaction status updates",
  "Fraud or suspicious activity alerts",
  "Payment request notifications",
  "Card activity notifications",
  "Customer support notifications",
  "Account balance alerts",
  "Security alerts",
  "Daily or weekly summary",
  "App updates & enhancements",
  "Promotional offers & updates",
  "Participate in a survey",
];

const NotificationSettings = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Notification Settings" />
        </View>
        <View className="pt-24 px-6 pb-8">
          <View className=" rounded-2xl bg-white p-5 dark:bg-n0">
            <Text className="border-b text-xl border-dashed border-n40 pb-6 font-semibold text-p1 dark:border-n70">
              Manage Notification
            </Text>
            <View className=" flex flex-col gap-y-4 pt-5">
              {settingsNames.map((item, index) => (
                <View
                  key={`${index}`}
                  className=" flex-row items-center justify-between border-b border-dashed border-n40 bg-white pb-5 dark:border-n70 dark:bg-n0"
                >
                  <Text className="font-semibold dark:text-white text-base">
                    {item}
                  </Text>
                  <CustomSwitch />
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default NotificationSettings;

const styles = StyleSheet.create({});

import { Image, StyleSheet, Text, View } from "react-native";
import dashedCircle from "@/assets/images/dashed-circle-bg.png";
import React from "react";
import MagePhoneCall from "@/assets/icons/MagePhoneCall";
import { router } from "expo-router";

const AskingForCall = () => {
  return (
    <View className="h-full bg-b50 dark:bg-n50 justify-center items-center">
      <View className="flex-row w-full items-center justify-center -mt-20">
        <View className=" h-[180px] w-[180px] items-center justify-center rounded-full bg-white text-[60px] text-p1 dark:bg-n0">
          <View className="flex h-[160px] w-[160px] items-center justify-center rounded-full ">
            <Image
              source={dashedCircle}
              className=" absolute top-0 left-0 right-0"
            />
            <MagePhoneCall />
          </View>
        </View>
      </View>
      <View className="px-6 pt-16">
        <Text className="font-inter text-[36px] font-bold leading-[120%] dark:text-white">
          We're going to call you..
        </Text>
        <Text className="py-5 text-[13px] text-n400 dark:text-n500">
          We're about to give you a call. Please ensure you're available to
          answer and confirm details.
        </Text>
        <Text className="text-sm text-n400 dark:text-n500">
          Want us to call a different number?{" "}
          <Text className="text-p1 underline pl-3">Change your number</Text>
        </Text>
      </View>
      <View className=" absolute bottom-0 left-0 right-0">
        <View className="px-6 pb-6">
          <Text
            onPress={() => router.push("/VerifyOTP" as any)}
            className="block w-full rounded-xl bg-p1 py-3 text-center font-semibold text-white"
          >
            Call Me
          </Text>
        </View>
      </View>
    </View>
  );
};

export default AskingForCall;

const styles = StyleSheet.create({});

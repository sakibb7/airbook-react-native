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
import qrCode from "@/assets/images/qr-code-white.png";
import qrCodeDark from "@/assets/images/qr-code.png";
import { PhCopy } from "@/assets/icons/Copy";
import BottomLink from "@/components/Buttons/BottomLink";

const AirbookRewards = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Airbook Rewards" />
        </View>
        <View className="mt-20 rounded-2xl bg-white p-10 dark:bg-n0  justify-center items-center mx-6">
          <Image source={qrCode} className="hidden dark:flex " />
          <Image source={qrCodeDark} className="dark:hidden" />
        </View>
        <View className="pt-7  px-6">
          <Text className="text-2xl font-semibold dark:text-white text-center">
            Get Special Rewards!
          </Text>
          <Text className="pt-2 text-xs text-n400 dark:text-n500 text-center">
            Copy or share the referral{" "}
            <Text className="text-sm text-n0">CODE</Text>
          </Text>
        </View>
        <View className="dark:bg-n5 mt-12 mx-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-p1 bg-white px-5 py-3 dark:bg-n0">
          <View className="flex-row items-start justify-center gap-x-1">
            <Text className="font-semibold dark:text-white">UJG654</Text>
            <Pressable className="-mt-1">
              <PhCopy color="#613bff" size="16px" />
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <BottomLink link="" linkName="Share Referral Code" />
    </View>
  );
};

export default AirbookRewards;

const styles = StyleSheet.create({});

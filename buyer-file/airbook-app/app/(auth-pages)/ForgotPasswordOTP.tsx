import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import PageTitle from "@/components/ui/PageTitle";
import OtpInputField from "@/components/inputFields/OtpInputField";
import BottomLink from "@/components/Buttons/BottomLink";

const ForgotPasswordOTP = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-16">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image
              source={topBgBackground}
              className="w-full h-[250px] -mt-20"
            />
          </View>
          <PageTitle pageName="Verify OTP" />
        </View>
        <View className="pt-4 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Please enter the One-Time Password (OTP) sent to your mobile number
            to verify your identity.
          </Text>
          <OtpInputField disabled={false} />
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/CreateNewPassword" />
    </View>
  );
};

export default ForgotPasswordOTP;

const styles = StyleSheet.create({});

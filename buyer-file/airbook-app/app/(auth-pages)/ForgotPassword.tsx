import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import BottomLink from "@/components/Buttons/BottomLink";
import FormField from "@/components/inputFields/FormField";
import PageTitle from "@/components/ui/PageTitle";

const ForgotPassword = () => {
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
          <PageTitle pageName="Forgot Password" />
        </View>
        <View className="pt-4 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Don't worry! Enter your email to receive instructions on how to
            reset your password.
          </Text>

          <View className="pt-7">
            <FormField isTitle={true} title="Email" placeholder="Enter email" />
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/ForgotPasswordOTP" />
    </View>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({});

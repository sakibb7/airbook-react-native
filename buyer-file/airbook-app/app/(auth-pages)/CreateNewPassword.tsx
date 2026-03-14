import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import PageTitle from "@/components/ui/PageTitle";
import FormField from "@/components/inputFields/FormField";
import BottomLink from "@/components/Buttons/BottomLink";

const CreateNewPassword = () => {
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
            Please enter a new password that is secure and at least eight
            characters long.
          </Text>

          <View className="pt-7">
            <FormField
              isTitle={true}
              title="New Password"
              placeholder="******"
            />
          </View>
          <View className="pt-4">
            <FormField
              isTitle={true}
              title="Confirm Password"
              placeholder="******"
            />
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Save" link="/SignUp" />
    </View>
  );
};

export default CreateNewPassword;

const styles = StyleSheet.create({});

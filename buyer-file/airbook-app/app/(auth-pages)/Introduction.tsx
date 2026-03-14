import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import FormField from "@/components/inputFields/FormField";
import BottomLink from "@/components/Buttons/BottomLink";

const Introduction = () => {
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
          <PageTitle pageName="Introduction" />
        </View>
        <View className="pt-4 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Welcome! Let’s explore exciting features designed to enhance your
            experience and make life easier.
          </Text>

          <View className="pt-7">
            <FormField
              isTitle={true}
              title="Your first name"
              placeholder="Enter name"
            />
          </View>
          <View className="pt-4 ">
            <Text className="text-base font-medium dark:text-white">
              Your birthday
            </Text>
            <View className="flex-row  gap-x-2   ">
              <View className="flex-1">
                <FormField
                  isTitle={false}
                  placeholder="Month"
                  keyboardType="numeric"
                />
              </View>
              <View className="flex-1">
                <FormField
                  isTitle={false}
                  placeholder="Day"
                  keyboardType="numeric"
                />
              </View>
              <View className="flex-1">
                <FormField
                  isTitle={false}
                  placeholder="Year"
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/SignUp" />
    </View>
  );
};

export default Introduction;

const styles = StyleSheet.create({});

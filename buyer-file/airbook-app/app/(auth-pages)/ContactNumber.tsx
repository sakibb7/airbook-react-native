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
import topBgBackground from "@/assets/images/top-bg-shape.png";
import TdesignChevronDown from "@/assets/icons/TdesignChevronDown";
import BottomLink from "@/components/Buttons/BottomLink";
import { router } from "expo-router";
import FormField from "@/components/inputFields/FormField";
import { useColorScheme } from "nativewind";

const ContactNumber = () => {
  const { colorScheme } = useColorScheme();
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
          <PageTitle pageName="Contact Number" />
        </View>
        <View className="pt-4 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Please provide your contact number. This will be used for important
            updates and account verification.
          </Text>
          <View className="flex-row items-center justify-start  pt-7 gap-x-2 ">
            <View className="">
              <Text className="pb-3 text-sm font-semibold dark:text-white">
                Country
              </Text>
              <Pressable
                onPress={() => router.push("/SearchCountryCode" as any)}
                className="flex-row items-center justify-center  rounded-xl border-x border-b-2 border-t border-n50 bg-white p-4 text-n50 dark:border-n400 dark:bg-n0"
              >
                <Text className=" pr-1  dark:text-white">UK+44</Text>
                <TdesignChevronDown
                  color={colorScheme === "dark" ? "white" : "black"}
                />
              </Pressable>
            </View>
            <View className="flex-1">
              <FormField isTitle={true} title="Phone Number" placeholder="" />
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/AskingForCall" />
    </View>
  );
};

export default ContactNumber;

const styles = StyleSheet.create({});

import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import FormField from "@/components/inputFields/FormField";
import google from "@/assets/images/google.png";
import fb from "@/assets/images/fb.png";
import appple from "@/assets/images/apple.png";
import { router } from "expo-router";

const SignIn = () => {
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
          <PageTitle pageName="Sign In" />
        </View>
        <View className="pt-4 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Welcome! Let’s explore exciting features designed to enhance your
            experience and make life easier.
          </Text>
          <View className="pt-7">
            <FormField isTitle={true} title="Email" placeholder="Enter email" />
          </View>
          <View className="pt-4">
            <FormField isTitle={true} title="Password" placeholder="******" />
          </View>
          <View className="flex-row justify-end items-end">
            <Text
              onPress={() => router.push("/ForgotPassword" as any)}
              className=" pt-2 text-base font-semibold text-p1 "
            >
              Forgot password?
            </Text>
          </View>
        </View>
        <View className="pt-12 px-6">
          <View className=" pb-7">
            <Text
              onPress={() => router.push("/Home" as any)}
              className="block w-full rounded-xl bg-p1 py-3 text-center font-semibold text-white"
            >
              Sign In
            </Text>
          </View>
          <View className="border-t border-dashed border-n100 dark:border-n70 flex justify-center items-center ">
            <Text className="text-[14px] font-semibold text-center -mt-[10px] bg-b50 dark:bg-n50 dark:text-white text-g60  w-fit px-2  ">
              Or Continue With
            </Text>
          </View>
          <View className="flex-row items-center justify-center pt-7">
            <View className="flex h-12 mr-4 w-12 items-center justify-center rounded-full bg-white dark:bg-n0">
              <Image source={google} />
            </View>
            <View className="flex h-12 w-12 mr-4 items-center justify-center rounded-full bg-white dark:bg-n0">
              <Image source={appple} />
            </View>
            <View className="flex h-12 w-12 items-center justify-center rounded-full bg-white dark:bg-n0">
              <Image source={fb} />
            </View>
          </View>
          <View className="flex-row items-center justify-center pt-4">
            <Text className="  font-medium text-n400 dark:text-n500">
              Don’t have an account?
            </Text>
            <Text
              onPress={() => router.push("/SignUp" as any)}
              className="text-p1 font-medium pl-1"
            >
              Sign Up
            </Text>
            <Text className="font-medium text-n400 dark:text-n500 pl-1">
              here
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({});

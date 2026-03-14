import { Image, Modal, ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import PageTitle from "@/components/ui/PageTitle";
import FormField from "@/components/inputFields/FormField";
import { router } from "expo-router";
import google from "@/assets/images/google.png";
import fb from "@/assets/images/fb.png";
import appple from "@/assets/images/apple.png";
import CheckBox from "react-native-check-box";
import loader from "@/assets/images/loader.png";
import useRotateAnimation from "@/hooks/useRotateAnimation";
import Animated from "react-native-reanimated";
import { useColorScheme } from "nativewind";

const SignUp = () => {
  const [checked, setChecked] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const { rotateAnimationStyle } = useRotateAnimation({ duration: 3000 });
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
          <PageTitle pageName="Sign Up" />
        </View>
        <View className="pt-4 px-6">
          <Text className="text-sm text-n400 dark:text-n500">
            Welcome! Let’s explore exciting features designed to enhance your
            experience and make life easier.
          </Text>
          <View className="flex-col gap-y-4 pt-3">
            <View className="">
              <FormField
                isTitle={true}
                title="Email"
                placeholder="Enter email"
              />
            </View>
            <View className="">
              <FormField
                isTitle={true}
                title="Referral Code (optional)"
                placeholder="Referral Code"
              />
            </View>
            <View className="">
              <FormField isTitle={true} title="Password" placeholder="******" />
            </View>

            <View className=" flex justify-start flex-row items-center gap-x-2">
              <CheckBox
                onClick={() => setChecked((prev) => !prev)}
                isChecked={checked}
                checkBoxColor="#613bff"
                checkedCheckBoxColor="#613bff"
              />
              <Text className="text-n400 dark:text-n500">
                Remember Password
              </Text>
            </View>
          </View>
        </View>
        <View className="pt-8 pb-8 px-6">
          <View className=" pb-7">
            <Text
              onPress={() => {
                setLogoutModal(true);
                setTimeout(() => {
                  setLogoutModal(false);
                  router.push("/YourProfile" as any);
                }, 2000);
              }}
              className="block w-full rounded-xl bg-p1 py-3 text-center font-semibold text-white"
            >
              Sign Up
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
              onPress={() => router.push("/SignIn" as any)}
              className="text-p1 font-medium pl-1"
            >
              Sign In
            </Text>
            <Text className="font-medium text-n400 dark:text-n500 pl-1">
              here
            </Text>
          </View>
        </View>
      </ScrollView>

      <Modal visible={logoutModal} transparent={true}>
        <View
          className="h-full justify-center items-center px-6"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="rounded-2xl bg-b50 p-7 dark:bg-n50  ">
            <Text className="pt-8 text-3xl font-bold dark:text-white text-center">
              Sign Up Successfully!
            </Text>

            <Text className="pt-3 text-sm font-semibold dark:text-white text-center">
              Please wait...
            </Text>
            <Text className="pt-5 text-[13px] text-n400 dark:text-n500 text-center">
              You have successfully signed in! Explore your account and enjoy
              our features to the fullest.
            </Text>
            <View className="flex items-center justify-center pt-8">
              <Animated.Image style={[rotateAnimationStyle]} source={loader} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({});

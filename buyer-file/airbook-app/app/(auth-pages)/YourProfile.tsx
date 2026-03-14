import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground2 from "@/assets/images/top-bg-shape2.png";
import userImg from "@/assets/images/user.png";
import SolarPenNewSquareOutline from "@/assets/icons/SolarPenNewSquareOutline";
import FormField from "@/components/inputFields/FormField";
import BottomLink from "@/components/Buttons/BottomLink";
import MaterialSymbolsCheckCircleOutlineRounded from "@/assets/icons/MaterialSymbolsCheckCircleOutlineRounded";

const YourProfile = () => {
  const [gender, setGender] = useState("");
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-28">
          <View className=" absolute top-0 left-0 right-0   ">
            <Image source={topBgBackground2} className="w-full h-[209px]  " />
          </View>
          <PageTitle pageName="Your Profile" />
        </View>
        <View className="flex items-center justify-center -mt-24 ">
          <View className="relative">
            <Image
              source={userImg}
              alt=""
              className="w-[140px] h-[140px] rounded-full object-cover"
            />

            <View className="absolute -right-2 bottom-5 flex h-8 w-8 items-center justify-center rounded-full bg-white">
              <View className="flex w-7 h-7 items-center justify-center rounded-full bg-p1">
                <SolarPenNewSquareOutline />
              </View>
            </View>
          </View>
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
          <View className="pt-4">
            <FormField
              isTitle={true}
              title="Phone Number"
              placeholder="Enter phone number"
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
          <View className="pt-4">
            <Text className="pb-3 text-sm font-semibold dark:text-white">
              Choose Gender
            </Text>
            <View className="flex-row items-center justify-between gap-x-2">
              {["Male", "Female"].map((item) => (
                <Pressable
                  onPress={() => setGender(item)}
                  key={item}
                  className={`flex-row items-center justify-between flex-1 rounded-xl border-x border-b-2 border-t  bg-white p-4 text-n400  dark:bg-n0   ${
                    item === gender
                      ? "border-p1"
                      : "border-n50 dark:border-n400"
                  }`}
                >
                  <Text className="text-sm pr-1 dark:text-white">{item}</Text>
                  <MaterialSymbolsCheckCircleOutlineRounded
                    color={item === gender ? "#613bff" : "#A6A6A6"}
                  />
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/CustomizeTrip" />
    </View>
  );
};

export default YourProfile;

const styles = StyleSheet.create({});

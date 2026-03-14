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
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import FormField from "@/components/inputFields/FormField";
import MaterialSymbolsCheckCircleOutlineRounded from "@/assets/icons/MaterialSymbolsCheckCircleOutlineRounded";
import { router } from "expo-router";
import TdesignChevronDown from "@/assets/icons/TdesignChevronDown";
import { useColorScheme } from "nativewind";
import BottomLink from "@/components/Buttons/BottomLink";

const AddNewPassenger = () => {
  const [gender, setGender] = useState("");
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white  ">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-24 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Add New Passenger" />
        </View>
        <View className="pt-24 px-6 pb-24">
          <View className=" rounded-2xl bg-white px-4 dark:bg-n0 flex-col gap-y-6 pb-4">
            <View className=" ">
              <Text className="border-b border-dashed border-n100 pb-4 text-xl font-semibold dark:border-n70 dark:text-white">
                Passenger Information
              </Text>
              <View className="">
                <View className="">
                  <FormField
                    isTitle={true}
                    title="Your first name"
                    placeholder="First name"
                  />
                </View>
                <View className="pt-4">
                  <FormField
                    isTitle={true}
                    title="Your Last name"
                    placeholder="First name"
                  />
                </View>
                <View className="pt-4">
                  <FormField
                    isTitle={true}
                    title="Phone Number"
                    placeholder="Enter phone number"
                  />
                </View>
                <View className="pt-4">
                  <FormField
                    isTitle={true}
                    title="Email"
                    placeholder="Enter Email"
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
                        <Text className="text-sm pr-1 dark:text-white">
                          {item}
                        </Text>
                        <MaterialSymbolsCheckCircleOutlineRounded
                          color={item === gender ? "#613bff" : "#A6A6A6"}
                        />
                      </Pressable>
                    ))}
                  </View>
                </View>
                <View className="flex-row items-center justify-start  pt-4 gap-x-2 ">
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
                    <FormField
                      isTitle={true}
                      title="Phone Number"
                      placeholder=""
                    />
                  </View>
                </View>
              </View>
            </View>
            <View className=" ">
              <Text className="border-b border-dashed border-n100 pb-4 text-xl font-semibold dark:border-n70 dark:text-white">
                Identity Card Information
              </Text>
              <View className="pt-4">
                <View className="">
                  <FormField
                    isTitle={true}
                    title="Identity Card Number"
                    placeholder="Identity Card Number"
                  />
                </View>

                <View className="pt-4">
                  <FormField
                    isTitle={true}
                    title="Contry"
                    placeholder="Select Country"
                  />
                </View>
                <View className="flex-row justify-between items-center gap-x-2">
                  <View className="flex-1 pt-4">
                    <FormField
                      isTitle={true}
                      title="Date of issue"
                      placeholder=""
                    />
                  </View>
                  <View className="flex-1 pt-4">
                    <FormField
                      isTitle={true}
                      title="Expire Date"
                      placeholder=""
                    />
                  </View>
                </View>
              </View>
            </View>
            <View className=" ">
              <Text className="border-b border-dashed border-n100 pb-4 text-xl font-semibold dark:border-n70 dark:text-white">
                Passport Information
              </Text>
              <View className="pt-4">
                <View className="">
                  <FormField
                    isTitle={true}
                    title="Passport Number"
                    placeholder="Passport Number"
                  />
                </View>

                <View className="pt-4">
                  <FormField
                    isTitle={true}
                    title="Contry"
                    placeholder="Select Country"
                  />
                </View>
                <View className="flex-row justify-between items-center gap-x-2">
                  <View className="flex-1 pt-4">
                    <FormField
                      isTitle={true}
                      title="Date of issue"
                      placeholder=""
                    />
                  </View>
                  <View className="flex-1 pt-4">
                    <FormField
                      isTitle={true}
                      title="Expire Date"
                      placeholder=""
                    />
                  </View>
                </View>
              </View>
            </View>
            <View className=" ">
              <Text className="border-b border-dashed border-n100 pb-4 text-xl font-semibold dark:border-n70 dark:text-white">
                Driving Licence Information
              </Text>
              <View className="pt-4">
                <View className="">
                  <FormField
                    isTitle={true}
                    title="Driving Licence"
                    placeholder="Driving Licence"
                  />
                </View>

                <View className="pt-4">
                  <FormField
                    isTitle={true}
                    title="Contry"
                    placeholder="Select Country"
                  />
                </View>
                <View className="flex-row justify-between items-center gap-x-2">
                  <View className="flex-1 pt-4">
                    <FormField
                      isTitle={true}
                      title="Date of issue"
                      placeholder=""
                    />
                  </View>
                  <View className="flex-1 pt-4">
                    <FormField
                      isTitle={true}
                      title="Expire Date"
                      placeholder=""
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink link="/PassengerList" linkName="Confirm" />
    </View>
  );
};

export default AddNewPassenger;

const styles = StyleSheet.create({});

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
import { PhMapPin } from "@/assets/icons/MapPin";
import FormField from "@/components/inputFields/FormField";
import { router } from "expo-router";
import TdesignChevronDown from "@/assets/icons/TdesignChevronDown";
import { useColorScheme } from "nativewind";
import CheckBox from "react-native-check-box";
import BottomLink from "@/components/Buttons/BottomLink";

const AddressDetails = () => {
  const { colorScheme } = useColorScheme();
  const [checked, setChecked] = useState(false);
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Address Details" />
        </View>
        <View className="pt-24 px-6">
          <View className=" flex-row items-center justify-start  rounded-2xl bg-white p-5 dark:bg-n0">
            <View className="flex items-center justify-center rounded-full bg-b50 p-3 text-2xl !leading-none text-p1 dark:bg-n50">
              <PhMapPin
                color={colorScheme === "dark" ? "white" : "black"}
                size="24px"
              />
            </View>
            <View className="pl-3">
              <Text className="text-xl font-semibold dark:text-white">
                United Kingdom
              </Text>
              <Text className="pt-1 text-xs text-n400 dark:text-n500">
                Camden Town, London, NW1 8QL
              </Text>
            </View>
          </View>
          <View className="pt-4">
            <FormField
              isTitle={true}
              title="Address Book"
              placeholder="Address"
            />
          </View>
          <View className="pt-4">
            <FormField
              isTitle={true}
              title="Note (Optional)"
              placeholder="Note"
            />
          </View>
          <View className="pt-4">
            <FormField
              isTitle={true}
              title="Contact Name"
              placeholder="John Smith"
            />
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
              <FormField isTitle={true} title="Phone Number" placeholder="" />
            </View>
          </View>
          <View className=" flex justify-start flex-row items-center gap-x-2 pt-2">
            <CheckBox
              onClick={() => setChecked((prev) => !prev)}
              isChecked={checked}
              checkBoxColor="#613bff"
              checkedCheckBoxColor="#613bff"
            />
            <Text className="text-n400 dark:text-n500">Remember Password</Text>
          </View>
        </View>
      </ScrollView>
      <BottomLink link="/SavedAddress" linkName="Save" />
    </View>
  );
};

export default AddressDetails;

const styles = StyleSheet.create({});

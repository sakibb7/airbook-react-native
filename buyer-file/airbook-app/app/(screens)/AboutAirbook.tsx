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
import topBgBackground2 from "@/assets/images/top-bg-shape2.png";
import aboutLogo from "@/assets/images/about-logo.png";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import { aboutLinks } from "@/constants/data";

const AboutAirbook = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-28">
          <View className=" absolute top-0 left-0 right-0   ">
            <Image source={topBgBackground2} className="w-full h-[209px]  " />
          </View>
          <PageTitle pageName="About AirBook" />
        </View>
        <View className="flex items-center justify-center -mt-24 ">
          <View className="relative">
            <Image
              source={aboutLogo}
              alt=""
              className="w-[140px] h-[140px] rounded-full object-cover"
            />
          </View>
          <View className="text-center pt-4">
            <Text className="text-2xl font-semibold dark:text-white">
              AirBook v10
            </Text>
            <Text className="font-semibold text-n400 dark:text-n500">
              example@gmail.com
            </Text>
          </View>
        </View>
        <View className="flex flex-col gap-y-2 pt-7 dark:text-white px-6 pb-8">
          {aboutLinks.map((item, idx) => (
            <Pressable
              key={`${item.id}`}
              className="flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0"
            >
              <View className="flex items-center justify-start gap-2">
                <Text className="font-inter font-medium dark:text-white">
                  {item.title}
                </Text>
              </View>

              <PhCaretRight color="#a6a6a6" size="20px" />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default AboutAirbook;

const styles = StyleSheet.create({});

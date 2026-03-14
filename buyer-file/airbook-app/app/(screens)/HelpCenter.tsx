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
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { faqData } from "@/constants/data";
import { Octicons } from "@expo/vector-icons";
import { PhHeadset } from "@/assets/icons/Headset";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import { PhFacebookLogo } from "@/assets/icons/Facebook";
import { PhTwitterLogo } from "@/assets/icons/Twitter";
import { PhGlobeSimple } from "@/assets/icons/GlobeSimple";
import { PhWhatsappLogo } from "@/assets/icons/WhatsApp";
import { PhInstagramLogo } from "@/assets/icons/Instagram";

const HelpCenter = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View>
          <View className=" absolute w-full -top-6 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full h-[250px]" />
          </View>
          <PageTitle pageName="Help Center" />
        </View>
        <View className=" flex-row items-center justify-between gap-x-2 text-center px-6 pb-10 pt-4 ">
          {["FAQ", "Contact Us"].map((item, idx) => (
            <Pressable
              key={`${idx}`}
              className={`flex-1  rounded-full  py-2   ${
                activeTab === idx ? "bg-white " : "bg-b200"
              }`}
              onPress={() => setActiveTab(idx)}
            >
              <Text
                className={`text-sm font-semibold   text-center ${
                  activeTab === idx ? "text-p1 " : "text-white"
                }`}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
        {activeTab === 0 && (
          <View className="pt-12 gap-y-2 px-6">
            {faqData.map(({ id, question, answer }, idx) => (
              <Pressable
                onPress={() => setActiveFaq(idx)}
                className={` px-4 pt-4 border border-white bg-white rounded-xl dark:border-n70 dark:bg-n0  ${
                  activeFaq === idx ? "dark:border-n0 border-p1 " : " "
                }`}
                key={id}
              >
                <View className="flex-row justify-between items-start">
                  <Text
                    className={`font-semibold text-base pr-5 pb-4 dark:text-white ${
                      activeFaq === idx ? "" : ""
                    }`}
                  >
                    {question}
                  </Text>
                  <Text>
                    <Octicons
                      name={activeFaq === idx ? "chevron-up" : "chevron-down"}
                      size={20}
                      color="#3f3f3f"
                    />
                  </Text>
                </View>
                {activeFaq === idx && (
                  <Text className="pt-3 pb-3  border-t border-dashed border-n100  text-sm text-n400 dark:border-n70 dark:text-n500 ">
                    {answer}
                  </Text>
                )}
              </Pressable>
            ))}
          </View>
        )}

        {activeTab === 1 && (
          <View className="flex flex-col gap-y-2 pt-12 px-6">
            <View className="flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0">
              <View className="flex-row items-center justify-start gap-x-2">
                <View className="flex w-8 h-8 items-center justify-center rounded-full bg-b50 dark:bg-n50">
                  <PhHeadset color="#613bff" size="16px" />
                </View>
                <Text className="font-inter font-medium dark:text-white">
                  Customer Support
                </Text>
              </View>

              <PhCaretRight color="#a6a6a6" size="20px" />
            </View>
            <View className="flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0">
              <View className="flex-row items-center justify-start gap-x-2">
                <View className="flex w-8 h-8 items-center justify-center rounded-full bg-b50 dark:bg-n50">
                  <PhGlobeSimple color="#613bff" size="16px" />
                </View>
                <Text className="font-inter font-medium dark:text-white">
                  Website
                </Text>
              </View>
              <PhCaretRight color="#a6a6a6" size="20px" />
            </View>
            <View className="flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0">
              <View className="flex-row items-center justify-start gap-x-2">
                <View className="flex w-8 h-8 items-center justify-center rounded-full bg-b50 dark:bg-n50">
                  <PhWhatsappLogo color="#613bff" size="16px" />
                </View>
                <Text className="font-inter font-medium dark:text-white">
                  WhatsApp
                </Text>
              </View>
              <PhCaretRight color="#a6a6a6" size="20px" />
            </View>
            <View className="flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0">
              <View className="flex-row items-center justify-start gap-x-2">
                <View className="flex w-8 h-8 items-center justify-center rounded-full bg-b50 dark:bg-n50">
                  <PhFacebookLogo color="#613bff" size="16px" />
                </View>
                <Text className="font-inter font-medium dark:text-white">
                  Facebook
                </Text>
              </View>
              <PhCaretRight color="#a6a6a6" size="20px" />
            </View>
            <View className="flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0">
              <View className="flex-row items-center justify-start gap-x-2">
                <View className="flex w-8 h-8 items-center justify-center rounded-full bg-b50 dark:bg-n50">
                  <PhTwitterLogo color="#613bff" size="16px" />
                </View>
                <Text className="font-inter font-medium dark:text-white">
                  Twitter
                </Text>
              </View>
              <PhCaretRight color="#a6a6a6" size="20px" />
            </View>
            <View className="flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0">
              <View className="flex-row items-center justify-start gap-x-2">
                <View className="flex w-8 h-8 items-center justify-center rounded-full bg-b50 dark:bg-n50">
                  <PhInstagramLogo color="#613bff" size="16px" />
                </View>
                <Text className="font-inter font-medium dark:text-white">
                  Instagram
                </Text>
              </View>
              <PhCaretRight color="#a6a6a6" size="20px" />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default HelpCenter;

const styles = StyleSheet.create({});

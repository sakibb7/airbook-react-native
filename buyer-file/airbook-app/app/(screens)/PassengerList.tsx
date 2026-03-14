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
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import { PhPlus } from "@/assets/icons/Plus";
import { PhPencilSimpleLine } from "@/assets/icons/PencilSimpleLine";
import { router } from "expo-router";
import BottomLink from "@/components/Buttons/BottomLink";
import { EvilIcons } from "@expo/vector-icons";

const names = [
  "Annette Black",
  "John Doe",
  "Jane Smith",
  "Michael Johnson",
  "Emily Davis",
  "Christopher Brown",
  "Jessica Wilson",
  "Matthew Moore",
  "Ashley Taylor",
  "Daniel Anderson",
];

const PassengerList = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>

          <View className=" px-6 pt-14 pb-6 flex-row justify-between items-center z-50 ">
            <View className="flex-row justify-start items-center gap-x-6">
              <Pressable onPress={() => router.back()}>
                <Text className="bg-white rounded-full flex-row justify-center items-center w-8 h-8">
                  <EvilIcons name="chevron-left" size={32} color="black" />
                </Text>
              </Pressable>

              <View className="  ">
                <Text
                  className="text-[28px] text-white "
                  style={{ fontFamily: "Lato_700Bold" }}
                >
                  Passenger List
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => router.push("/AddNewPassenger" as any)}
              className="flex items-center justify-center rounded-full border border-white p-2 text-white"
            >
              <PhPlus color="white" size="16px" />
            </Pressable>
          </View>

          <View className="mt-20 flex flex-col rounded-2xl bg-white p-4 dark:bg-n0 mx-6">
            {names.map((name, idx) => (
              <Pressable
                key={`${idx}`}
                className="flex-row items-center justify-between rounded-xl border-b border-n40 p-4 dark:border-n70"
              >
                <View className="flex-row items-center justify-start gap-x-3 font-semibold dark:text-white">
                  <Text className="text-semibold text-base dark:text-white">
                    {idx + 1}
                  </Text>
                  <Text className="text-semibold text-base dark:text-white">
                    {name}
                  </Text>
                </View>

                <PhPencilSimpleLine color="#a6a6a6" size="18px" />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
      <BottomLink link="/AddNewPassenger" linkName="Add Passenger" />
    </View>
  );
};

export default PassengerList;

const styles = StyleSheet.create({});

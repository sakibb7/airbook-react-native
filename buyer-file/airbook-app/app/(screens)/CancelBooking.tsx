import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { PhRadioButton } from "@/assets/icons/RadioButton";
import { PhUploadSimple } from "@/assets/icons/UploadSimple";
import * as DocumentPicker from "expo-document-picker";
import { useColorScheme } from "nativewind";

import { router } from "expo-router";
import RotateCheckCircle from "@/components/ui/RotateCheckCircle";

const cancelItems = [
  "Change in Travel Plans",
  "Flight Cancellation",
  "Weather Conditions",
  "Financial Issues",
  "Incorrect Booking Information",
  "Double Booking",
  "Change of Destination",
];

const CancelBooking = () => {
  const [cancelModal, setCancelModal] = useState(false);
  const [selected, setSlected] = useState(0);
  const { colorScheme } = useColorScheme();

  const selectFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({});
      console.log(result);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Cancel Booking" />
        </View>
        <View className="pt-20 px-6">
          <Text className="text-lg font-semibold dark:text-white">
            Choose a reason for cancellation
          </Text>
          <Text className="pt-2 text-sm text-n400 dark:text-n500">
            Please select a reason for cancelling your booking from the options
            below.
          </Text>
        </View>
        <View className=" flex flex-col px-6 gap-y-4 pt-7">
          {cancelItems.map((item, idx) => (
            <Pressable
              onPress={() => setSlected(idx)}
              key={`${idx}`}
              className={`flex-row  items-center justify-between ${
                cancelItems.length === idx + 1
                  ? ""
                  : "border-b border-dashed border-n100 pb-4 dark:border-n70"
              }`}
            >
              <Text className=" font-medium dark:text-white">{item}</Text>
              <PhRadioButton
                color={selected === idx ? "#613bff" : "#A6A6A6"}
                size="20px"
                type={selected === idx ? "fill" : "default"}
              />
            </Pressable>
          ))}
        </View>

        <View className="pt-7 px-6 pb-28">
          <Text className="pb-3 text-lg font-semibold">Upload Documents</Text>
          <Pressable
            onPress={selectFile}
            className="flex items-center justify-center rounded-3xl border border-dashed border-black bg-white px-5 py-7 dark:bg-n0"
          >
            <View className="flex flex-col items-center justify-center gap-3 text-center">
              <View>
                <View className="flex  items-center justify-center rounded-full border border-dashed border-p1 bg-b50 p-4  dark:bg-n50">
                  <PhUploadSimple color="#613bff" size="24px" />
                </View>
              </View>
              <Text className="text-lg font-semibold dark:text-white">
                Upload
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
      <View className="absolute bottom-0 left-0 right-0">
        <View className="rounded-t-3xl bg-white p-6 dark:bg-n6">
          <Pressable
            onPress={() => {
              setCancelModal(true);
            }}
          >
            <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
              Submit
            </Text>
          </Pressable>
        </View>
      </View>

      <Modal visible={cancelModal} transparent={true}>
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
            <View className=" justify-center items-center">
              <RotateCheckCircle />
            </View>
            <Text className="pt-8 text-3xl font-bold dark:text-white text-center">
              Cancel Successfully!
            </Text>

            <Text className="pt-3 text-sm font-semibold dark:text-white text-center">
              Please wait...
            </Text>
            <Text className="pt-5 text-[13px] text-n400 dark:text-n500 text-center">
              Your booking has been successfully canceled. Thank you for using
              our service!
            </Text>

            <View className=" pt-6 flex-row justify-between items-center gap-x-2">
              <Pressable
                className="flex-1"
                onPress={() => {
                  setCancelModal(false);
                  router.push("/Home" as any);
                }}
              >
                <Text className="border border-p1 py-3 text-center font-semibold dark:bg-n75 dark:text-white rounded-lg">
                  Back to Home
                </Text>
              </Pressable>
              <Pressable
                className="flex-1"
                onPress={() => router.push("/TransactionHistory" as any)}
              >
                <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
                  View Transaction
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CancelBooking;

const styles = StyleSheet.create({});

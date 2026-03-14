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
import topBgBackground from "@/assets/images/top-bg-shape2.png";
import { carData, flightsData, hotelData } from "@/constants/data";
import { router } from "expo-router";
import planePrimaryIllus from "@/assets/images/plane-primary-illus.png";
import { PhCalendar } from "@/assets/icons/Calendar";
import { PhClock } from "@/assets/icons/Clock";
import { PhDotsThreeVertical } from "@/assets/icons/DotsThreeVertical";
import { PhXCircle } from "@/assets/icons/XCircle";
import { PhStarFill } from "@/assets/icons/StarIcon";
import { useColorScheme } from "nativewind";
import ActiveItems from "@/components/bookingTabData/ActiveItems";
import CompletedItems from "@/components/bookingTabData/CompletedItems";
import CancelItems from "@/components/bookingTabData/CancelItems";

const Bookings = () => {
  const [acitveTab, setActiveTab] = useState(0);
  const [showMoreButton, setShowMoreButton] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full  " />
          </View>
          <PageTitle pageName="My Bookings" hideBackBautton={true} />
        </View>
        <View className=" flex-row items-center justify-between gap-x-2 text-center px-6 pb-16 ">
          {["Active", "Completed", "Cancelled"].map((item, idx) => (
            <Pressable
              key={`${idx}`}
              className={`flex-1  rounded-full  py-2   ${
                acitveTab === idx ? "bg-white " : "bg-b200"
              }`}
              onPress={() => setActiveTab(idx)}
            >
              <Text
                className={`text-sm font-semibold   text-center ${
                  acitveTab === idx ? "text-p1 " : "text-white"
                }`}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
        <View className="pt-4 px-6 pb-16">
          {acitveTab === 0 && <ActiveItems />}
          {acitveTab === 1 && <CompletedItems />}
          {acitveTab === 2 && <CancelItems />}
        </View>
      </ScrollView>
      <Modal visible={showCancelModal} transparent={true}>
        <View
          className="h-full justify-end "
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="  z-10 dark:text-white">
            <View className="relative   rounded-t-3xl bg-b50 dark:bg-n50">
              <View className="absolute left-[43%] top-2 h-1 w-[60px] rounded-full bg-n100 bg-opacity-15"></View>
              <View className="px-6 pt-8">
                <View className="flex flex-col items-center justify-center gap-y-3 border-b border-dashed border-n100 pb-7 dark:border-n70">
                  <Text className=" text-center text-3xl font-bold dark:text-white">
                    Cancel Booking
                  </Text>
                  <Text className="text-center0 text-n400 dark:text-n500">
                    Reset your access effortlessly and regain control
                  </Text>
                </View>
                <View className="py-7 text-start">
                  <Text className="text-lg font-semibold dark:text-white">
                    Are you sure you want to cancel your ticket booking now?
                  </Text>
                  <Text className="pt-4 text-sm text-n400 dark:text-n500">
                    Confirm if you want to cancel your booking.
                  </Text>
                </View>
              </View>

              <View className="flex-row  items-center justify-between rounded-t-2xl bg-white p-6 dark:bg-n0">
                <Pressable
                  onPress={() => {
                    setShowCancelModal(false);
                  }}
                  className="flex-1 pr-1"
                >
                  <Text className=" rounded-lg border border-p1 py-3 text-center font-semibold dark:text-white">
                    Cancel
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => router.push("/CancelBooking" as any)}
                  className="flex-1 pl-1"
                >
                  <Text className=" rounded-lg bg-p1 py-3 text-center font-semibold text-white">
                    Confirm
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Bookings;

const styles = StyleSheet.create({});

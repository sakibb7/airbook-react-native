import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import { flightsData } from "@/constants/data";
import FlightCard from "@/components/cards/FlightCard";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import { PhCoins } from "@/assets/icons/Coins";
import CustomSwitch from "@/components/ui/CustomSwitch";
import { PhBagSimple } from "@/assets/icons/BagSimple";
import { PhMapPin } from "@/assets/icons/MapPin";
import { PhXCircle } from "@/assets/icons/XCircle";
import BottomLink from "@/components/Buttons/BottomLink";

const PaymentConfirmation = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-24">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full " />
          </View>
          <PageTitle pageName="Payment Confirmation" />
        </View>
        <View
          className="bg-b50 -mt-10  dark:bg-n50 rounded-t-3xl"
          style={{ zIndex: 2 }}
        >
          <View className="flex flex-col px-6 pt-8 -mt-20 ">
            {flightsData.slice(2, 3).map((flight, idx) => (
              <FlightCard {...flight} key={`${idx}`} />
            ))}
          </View>
        </View>
        <View className="px-6 pb-28">
          <View className="mt-2 flex-row items-center justify-between rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="text-lg font-semibold dark:border-n70">
              Payment Method
            </Text>
            <PhCaretRight color="" size="20px" />
          </View>
          <View className="mt-2 rounded-3xl bg-white p-5 dark:bg-n0">
            <View className="flex-row items-center justify-between border-b border-dashed border-n100 pb-3 font-semibold dark:border-n70">
              <View className="flex-row items-center justify-start gap-x-1">
                <PhCoins color="#613bff" size="16px" />
                <Text className="">You have 8,000 Points</Text>
              </View>
              <CustomSwitch />
            </View>
            <View className="flex flex-col gap-3 pt-3 text-[13px]">
              <Text className="text-n400 dark:text-n500">
                We'll give you a quick call on +8865151356 to verify your
                number. Next, jus
              </Text>
            </View>
          </View>
          <View className="mt-2 flex-row items-center justify-between rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="text-lg font-semibold dark:border-n70">
              Discount / Vouchers
            </Text>
            <PhCaretRight color="" size="20px" />
          </View>
          <View className="mt-2 rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="border-b border-dashed border-n100 pb-3 text-lg font-semibold dark:border-n70">
              Price Details
            </Text>
            <View className="flex flex-col gap-y-3 border-b border-dashed border-n100 pb-3 pt-5 text-[13px] font-semibold dark:border-n70">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                  <PhBagSimple color="" size="16px" />
                  <Text>Emirates (Adult) x1</Text>
                </View>
                <Text className=" font-medium">$1,700,00</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1 text-n400 dark:text-n500">
                  <PhMapPin color="" size="16px" />
                  <Text>Travel Insurance</Text>
                </View>
                <Text className=" font-medium">$40.00</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1 text-n400 dark:text-n500">
                  <PhXCircle color="" size="16px" />
                  <Text>Tax</Text>
                </View>
                <Text className=" font-medium">$20.00</Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between pt-3 font-semibold">
              <Text>Total</Text>
              <Text className=" font-medium">$1760.00</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Confirm Payment" link="/BookingSuccessfull" />
    </View>
  );
};

export default PaymentConfirmation;

const styles = StyleSheet.create({});

import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape2.png";
import hotelImg from "@/assets/images/hotel-details-img-1.png";
import { PhStarFill } from "@/assets/icons/StarIcon";
import { PhPencilSimpleLine } from "@/assets/icons/PencilSimpleLine";
import { PhCopy } from "@/assets/icons/Copy";
import { PhRadioButton } from "@/assets/icons/RadioButton";
import { PhBagSimple } from "@/assets/icons/BagSimple";
import { PhMapPin } from "@/assets/icons/MapPin";
import { PhXCircle } from "@/assets/icons/XCircle";
import BottomLink from "@/components/Buttons/BottomLink";
import { useColorScheme } from "nativewind";

const HotelConfirmPay = () => {
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-24">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full  " />
          </View>
          <PageTitle pageName="Confirm Payment" />
        </View>
        <View className="flex flex-col gap-y-2 px-6 -mt-20 pb-28">
          <View className="rounded-3xl bg-white p-5 dark:bg-n0">
            <View className="flex-row items-center justify-start  border-b border-dashed border-n100 pb-4 dark:border-n70">
              <View className="pr-3">
                <Image
                  source={hotelImg}
                  className="h-[114px] w-[108px] rounded-xl object-cover"
                />
              </View>
              <View className=" ">
                <View className="flex-row items-center justify-start gap-x-2">
                  <View className="flex-row items-center justify-start gap-x-1 rounded-sm bg-b50 px-2 py-0.5 text-xs">
                    <PhStarFill color="#613bff" size="16px" />
                    <Text>4.5</Text>
                  </View>
                  <Text className="text-xs text-n400 dark:text-n500">
                    ( 2365 reviews )
                  </Text>
                </View>
                <Text className="pt-2 font-semibold text-lg dark:text-white">
                  Sunset Paradise Hotel
                </Text>
                <Text className="text-sm text-n400 dark:text-n500">
                  Sunset Paradise Hotel
                </Text>
                <Text className="flex-row items-center justify-start gap-x-1 pt-2 text-xs text-n400 dark:text-n500">
                  2 adults
                  <Text className="block size-1 rounded-full bg-p1"></Text> 1
                  children
                </Text>
              </View>
            </View>
            <View className="pt-4">
              <View className="flex-row items-center justify-between text-sm">
                <Text className="text-n400 dark:text-n500">Dates</Text>

                <View className="flex-row items-center">
                  <Text className="dark:text-white">
                    May 06, 2024 - -June 04, 2024
                  </Text>
                  <PhPencilSimpleLine color="#613bff" size="16px" />
                </View>
              </View>
              <View className="flex-row items-center justify-between pt-3 text-sm">
                <Text className="text-n400 dark:text-n500">Guests</Text>
                <View className="flex-row items-center">
                  <Text className="dark:text-white">2 Adults - 1 Child</Text>
                  <PhPencilSimpleLine color="#613bff" size="16px" />
                </View>
              </View>
            </View>
          </View>
          <View className="rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="border-b border-dashed border-n100 pb-3 dark:text-white text-lg font-semibold dark:border-n70">
              Transaction Details
            </Text>
            <View className="flex flex-col gap-3 pt-5 text-[13px] font-semibold">
              <View className="flex-row items-center justify-between">
                <View className="flex items-center justify-start gap-1 text-n400 dark:text-n500">
                  <Text className="dark:text-white">Payment Method</Text>
                </View>

                <View className="flex-row items-center">
                  <Text className="dark:text-white">AirBook Wallet</Text>
                  <PhPencilSimpleLine color="#613bff" size="16px" />
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex items-center justify-start gap-1 text-n400 dark:text-n500">
                  <Text className="dark:text-white">Booking ID</Text>
                </View>

                <View className="flex-row items-center">
                  <Text className="dark:text-white">NHD65465</Text>
                  <PhCopy color="#613bff" size="16px" />
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex items-center justify-start gap-1 text-n400 dark:text-n500">
                  <Text className="dark:text-white">Reference ID</Text>
                </View>

                <View className="flex-row items-center">
                  <Text className="dark:text-white">NHD65465</Text>
                  <PhCopy color="#613bff" size="16px" />
                </View>
              </View>
            </View>
          </View>
          <View className="rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className=" text-lg font-semibold dark:text-white">
              Choose how to pay
            </Text>

            <View className="flex flex-col gap-y-2 pt-3">
              {["Pay in full", "Pay Helf, Half Later"].map((item, idx) => (
                <View
                  key={`${idx}`}
                  className=" flex-row items-center justify-between rounded-xl border border-n40 p-3 dark:border-n70"
                >
                  <Text className="font-semibold dark:text-white">{item}</Text>

                  <PhRadioButton color="#a6a6a6" size="20px" />
                </View>
              ))}
            </View>
          </View>
          <View className="mt-2 rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="border-b dark:text-white border-dashed border-n100 pb-3 text-lg font-semibold dark:border-n70">
              Price Details
            </Text>
            <View className="flex flex-col gap-y-3 border-b border-dashed border-n100 pb-3 pt-5 text-[13px] font-semibold dark:border-n70">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-1 ">
                  <PhBagSimple
                    color={colorScheme === "light" ? "#000" : "#fff"}
                    size="16px"
                  />
                  <Text className="text-n400 dark:text-n500">
                    Emirates (Adult) x1
                  </Text>
                </View>
                <Text className=" font-medium text-n400 dark:text-n500">
                  $1,700,00
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1 text-n400 dark:text-n500">
                  <PhMapPin
                    color={colorScheme === "light" ? "#000" : "#fff"}
                    size="16px"
                  />
                  <Text className="text-n400 dark:text-n500">
                    Travel Insurance
                  </Text>
                </View>
                <Text className=" font-medium text-n400 dark:text-n500">
                  $40.00
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1 text-n400 dark:text-n500">
                  <PhXCircle
                    color={colorScheme === "light" ? "#000" : "#fff"}
                    size="16px"
                  />
                  <Text className="text-n400 dark:text-n500">Tax</Text>
                </View>
                <Text className=" font-medium text-n400 dark:text-n500">
                  $20.00
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between pt-3 font-semibold">
              <Text className="text-n400 dark:text-n500">Total</Text>
              <Text className=" font-medium text-n400 dark:text-n500">
                $1760.00
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink link="/BookingSuccessfull" linkName="Continue" />
    </View>
  );
};

export default HotelConfirmPay;

const styles = StyleSheet.create({});

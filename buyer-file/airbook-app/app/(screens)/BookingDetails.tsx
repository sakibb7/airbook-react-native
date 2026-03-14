import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape2.png";
import { PhCopy } from "@/assets/icons/Copy";
import barCode from "@/assets/images/bar-code.png";
import { PhStarFill } from "@/assets/icons/StarIcon";
import planeIllus from "@/assets/images/plane-primary-illus.png";
import { PhXCircle } from "@/assets/icons/XCircle";
import { PhMapPin } from "@/assets/icons/MapPin";
import { PhBagSimple } from "@/assets/icons/BagSimple";
import hotelImg from "@/assets/images/hotel-details-img-1.png";

const BookingDetails = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Transaction Details" />
        </View>
        <View className="flex flex-col gap-y-2 pt-16 pb-6 px-6">
          <View className="rounded-3xl bg-white p-5 dark:bg-n0">
            <View className="flex-row items-center justify-between">
              <Text className="font-semibold dark:text-white">Booking ID:</Text>
              <Text className="font-semibold">
                PLD56461
                <PhCopy color="#613bff" size="16px" />
              </Text>
            </View>
            <View className="pt-4">
              <Image source={barCode} className="w-full" />
            </View>
            <Text className="pt-3 text-center text-xs text-n400 dark:text-n500">
              Reset your access effortlessly and regain control with our
              password recovery service.
            </Text>
          </View>
          <View className="rounded-3xl bg-white p-5 dark:bg-n0">
            <View className="flex-row items-center justify-start gap-x-3 pb-4">
              <View className="">
                <Image
                  source={hotelImg}
                  className="h-[114px] w-[108px] rounded-xl "
                />
              </View>
              <View className="">
                <View className="flex-row items-center justify-start gap-x-2">
                  <View className="flex-row items-center justify-start gap-x-1 rounded-sm bg-b50 px-2 py-0.5 text-xs">
                    <PhStarFill color="#613bff" size="16px" />
                    <Text>4.5</Text>
                  </View>
                  <Text className="text-xs text-n400 dark:text-n500">
                    ( 2365 reviews )
                  </Text>
                </View>
                <Text className="pt-2 font-semibold dark:text-white">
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
            <View className="flex-row items-center justify-between border-y border-dashed border-n100 py-4 dark:border-n70">
              <View className="">
                <Text className="pt-2 text-sm text-n400 dark:text-n500">
                  Check in
                </Text>
                <Text className="text-3xl font-bold dark:text-white">
                  16 Sep
                </Text>
              </View>
              <View className="">
                <Image source={planeIllus} className="w-[130px]" />

                <Text className="-mt-1 flex-row items-center justify-center text-xs text-n400 dark:text-n500 text-center">
                  2 night
                </Text>
              </View>
              <View className="text-end">
                <Text className="pt-2 text-sm text-n400 dark:text-n500">
                  Check out
                </Text>
                <Text className="text-3xl font-bold dark:text-white">
                  17 Sep
                </Text>
              </View>
            </View>
            <View className="border-b border-dashed border-n100 py-4 text-sm dark:border-n70">
              <View className="flex-row items-center justify-between">
                <Text className="text-n400 dark:text-n500">
                  Rooms and Guests
                </Text>
                <Text className="dark:text-white">2 Rooms - 2 Guests</Text>
              </View>
              <View className="flex-row items-center justify-between pt-3">
                <Text className="text-n400 dark:text-n500">Guests Info</Text>
                <Text className="dark:text-white">Jhon Smith</Text>
              </View>
            </View>
            <View className="pt-4">
              <Text className="pb-3 text-lg font-semibold dark:text-white">
                Price Details
              </Text>
              <View className="flex flex-col gap-y-3 border-b border-dashed border-n100 pb-3 text-[13px] font-semibold dark:border-n70">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center justify-start gap-x-1 ">
                    <PhBagSimple color="#505050" size="16px" />
                    <Text className="text-n400 dark:text-n500">
                      Emirates (Adult) x1
                    </Text>
                  </View>
                  <Text className="font-medium text-n400 dark:text-n500">
                    $1,700,00
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                    <PhMapPin color="#505050" size="16px" />
                    <Text className="text-n400 dark:text-n500">
                      Travel Insurance
                    </Text>
                  </View>
                  <Text className="font-medium text-n400 dark:text-n500">
                    $40.00
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center justify-start gap-x-1 text-n400 dark:text-n500">
                    <PhXCircle color="#505050" size="16px" />
                    <Text className="text-n400 dark:text-n500">Tax</Text>
                  </View>
                  <Text className="font-medium text-n400 dark:text-n500">
                    $20.00
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between pt-3 font-semibold">
                <Text className="font-medium text-n400 dark:text-n500">
                  Total
                </Text>
                <Text className="font-medium text-n400 dark:text-n500">
                  $1760.00
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default BookingDetails;

const styles = StyleSheet.create({});

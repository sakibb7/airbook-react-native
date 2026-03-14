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
import { PhClock } from "@/assets/icons/Clock";
import { PhCoins } from "@/assets/icons/Coins";
import { PhCreditCard } from "@/assets/icons/CreditCard";

const DiscountVouchers = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Discount / Vouchers" />
        </View>
        <View className="flex flex-col gap-y-2 pt-20 px-6">
          <View className="rounded-2xl bg-white p-5 dark:bg-n0">
            <View className="flex-row items-center justify-start gap-x-2 border-b border-dashed border-n100 pb-4 dark:border-n70">
              <PhCoins color="#613bff" size="20px" />
              <Text className="font-semibold dark:text-white">
                20% Off Your Next Flight
              </Text>
            </View>
            <Text className="pt-4 text-xs text-n400 dark:text-n500">
              Save 20% on your next flight booking. Use promo code at checkout.
              Limited time offer only.
            </Text>
            <View className="flex-row items-center justify-between pt-3">
              <View className="flex-row items-start justify-start gap-x-3">
                <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhClock color="#613bff" size="20px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Valid until
                  </Text>
                  <Text className="pt-1 text-sm font-semibold dark:text-white">
                    Dec 24, 2024
                  </Text>
                </View>
              </View>
              <View className="flex-row items-start justify-start gap-x-3">
                <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  {/* <i className="ph ph-credit-card"></i> */}
                  <PhCreditCard color="#613bff" size="20px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Min Transection
                  </Text>
                  <Text className="pt-1 text-sm font-semibold dark:text-white">
                    $1,000.00
                  </Text>
                </View>
              </View>
            </View>
            <View className="pt-5">
              <Pressable className=" rounded-xl bg-p1 py-2 ">
                <Text className=" text-center text-sm font-semibold text-white">
                  Used
                </Text>
              </Pressable>
            </View>
          </View>
          <View className="rounded-2xl bg-white p-5 dark:bg-n0">
            <View className="flex-row items-center justify-start gap-x-2 border-b border-dashed border-n100 pb-4 dark:border-n70">
              <PhCoins color="#613bff" size="20px" />
              <Text className="font-semibold dark:text-white">
                $50 Off Your First Booking
              </Text>
            </View>
            <Text className="pt-4 text-xs text-n400 dark:text-n500">
              Enjoy $50 off your first booking! Use code at checkout. Limited
              time offer, so book now!
            </Text>
            <View className="flex-row items-center justify-between pt-3">
              <View className="flex-row items-start justify-start gap-x-3">
                <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhClock color="#613bff" size="20px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Valid until
                  </Text>
                  <Text className="pt-1 text-sm font-semibold dark:text-white">
                    Dec 24, 2024
                  </Text>
                </View>
              </View>
              <View className="flex-row items-start justify-start gap-x-3">
                <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhCreditCard color="#613bff" size="20px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Min Transection
                  </Text>
                  <Text className="pt-1 text-sm font-semibold dark:text-white">
                    $1,000.00
                  </Text>
                </View>
              </View>
            </View>
            <View className="pt-5">
              <Pressable className=" rounded-xl bg-b50 py-2 dark:bg-n50 ">
                <Text className=" text-center text-sm font-semibold dark:text-white ">
                  Used
                </Text>
              </Pressable>
            </View>
          </View>
          <View className="rounded-2xl bg-white p-5 dark:bg-n0">
            <View className="flex-row items-center justify-start gap-x-2 border-b border-dashed border-n100 pb-4 dark:border-n70">
              <PhCoins color="#613bff" size="20px" />
              <Text className="font-semibold dark:text-white">
                Free Upgrade to Business Class
              </Text>
            </View>
            <Text className="pt-4 text-xs text-n400 dark:text-n500">
              Upgrade to Business Class for free on your next flight. Enjoy
              luxury and comfort on us.
            </Text>
            <View className="flex-row items-center justify-between pt-3">
              <View className="flex-row items-start justify-start gap-x-3">
                <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhClock color="#613bff" size="20px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Valid until
                  </Text>
                  <Text className="pt-1 text-sm font-semibold dark:text-white">
                    Dec 24, 2024
                  </Text>
                </View>
              </View>
              <View className="flex-row items-start justify-start gap-x-3">
                <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhCreditCard color="#613bff" size="20px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Min Transection
                  </Text>
                  <Text className="pt-1 text-sm font-semibold dark:text-white">
                    $1,000.00
                  </Text>
                </View>
              </View>
            </View>
            <View className="pt-5">
              <Pressable className=" rounded-xl bg-b50 py-2 dark:bg-n50 ">
                <Text className=" text-center text-sm font-semibold dark:text-white ">
                  Used
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default DiscountVouchers;

const styles = StyleSheet.create({});

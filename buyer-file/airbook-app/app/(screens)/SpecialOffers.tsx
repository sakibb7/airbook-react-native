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
import topBgBackground from "@/assets/images/top-bg-shape.png";
import planeIllus from "@/assets/images/plane-illus.png";
import { PhCopy } from "@/assets/icons/Copy";
import { PhClock } from "@/assets/icons/Clock";
import BottomLink from "@/components/Buttons/BottomLink";

const SpecialOffers = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image
              source={topBgBackground}
              className="w-full h-[270px] -mt-12"
            />
          </View>
          <PageTitle pageName="Special Offers" />
        </View>
        <View className="px-6 pb-24">
          <Pressable className="mt-7 w-full  rounded-3xl bg-b200 pl-5 overflow-hidden border border-dashed border-white ">
            <View className="flex-row items-center justify-between ">
              <View>
                <Text className="font-inter text-4xl font-bold text-white">
                  26% off
                </Text>
                <Text className="pt-1 font-semibold text-white text-base">
                  Limited Offer
                </Text>
                <Text className="text-xs text-white">
                  Discover captivating stories
                </Text>
              </View>
              <View className="relative">
                <Image source={planeIllus} />
              </View>
            </View>
          </Pressable>
          <View className="pt-7">
            <Text className="text-xl font-semibold dark:text-white">
              Save 26% on Your Next Flight
            </Text>
            <Text className="pt-4 text-sm text-n400 dark:text-n500">
              Don't miss out on this limited-time offer! Book your next flight
              now and enjoy a 26% discount. Whether it's a quick getaway or a
              long-awaited vacation, savings like this won't last!
            </Text>
          </View>
          <View className="pt-7">
            <View className="flex-row items-start justify-center gap-x-1 rounded-xl border border-dashed border-p1 bg-white py-3 dark:bg-n0">
              <Text className="font-semibold dark:text-white pr-3">NKX6K5</Text>

              <PhCopy color="#613bff" size="16px" />
            </View>
            <View className="mt-2 flex-row items-center justify-between rounded-xl border border-dashed border-p1 bg-white p-5 dark:bg-n0">
              <View className="flex-row items-start justify-start gap-x-2 border-r border-dashed border-n100 dark:border-n70">
                <View className="flex-row items-center justify-center rounded-full bg-b50 p-2 dark:bg-n50">
                  <PhClock color="#613bff" size="16px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Valid until
                  </Text>
                  <Text className="font-semibold text-n400 dark:text-n500">
                    Dec 30, 2024
                  </Text>
                </View>
              </View>

              <View className="flex-row  items-start justify-start gap-x-2 pl-6">
                <View className="flex items-center justify-center rounded-full bg-b50 p-2 dark:bg-n50">
                  <PhClock color="#613bff" size="16px" />
                </View>
                <View className="">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Valid until
                  </Text>
                  <Text className="font-semibold text-n400 dark:text-n500">
                    Dec 30, 2024
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View className="pt-7">
            <Text className="text-xl font-semibold dark:text-white">
              Terms and Conditions
            </Text>
            <Text className="pt-4 text-sm text-n400 dark:text-n500">
              By using our services, you agree to abide by these terms and
              conditions. All bookings are subject to availability, and prices
              may change without notice. You must provide accurate information
              during the booking process. We reserve the right to cancel
              bookings for any reason, including non-compliance with our
              policies.
            </Text>
            <Text className="pt-4 text-sm text-n400 dark:text-n500">
              Refunds and cancellations are subject to our refund policy. We are
              not responsible for delays, cancellations, or changes made by
              airlines. By using our platform, you accept that all transactions
              are at your own risk. Please review all terms thoroughly before
              confirming your booking to ensure a smooth experience.
            </Text>
          </View>
        </View>
      </ScrollView>
      <BottomLink link="" linkName="Claim Discount" />
    </View>
  );
};

export default SpecialOffers;

const styles = StyleSheet.create({});

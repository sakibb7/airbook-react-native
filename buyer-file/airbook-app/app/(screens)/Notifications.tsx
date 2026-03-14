import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { PhBell } from "@/assets/icons/BellIcon";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import { PhWarningOctagonLight } from "@/assets/icons/WarningCircle";
import { PhShieldCheck } from "@/assets/icons/ShieldCheck";
import { PhAirplaneTilt } from "@/assets/icons/AirplaneTilt";

const Notifications = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-16">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image
              source={topBgBackground}
              className="w-full h-[250px] -mt-20"
            />
          </View>
          <PageTitle
            pageName="Notifications"
            isRightIcon={true}
            link="/NotificationSettings"
          >
            <PhBell color="white" size="16" />
          </PageTitle>
        </View>
        <View className="px-6 pt-6">
          <Text className="text-xl font-semibold dark:text-white">
            Recent History
          </Text>
          <View className=" flex-col gap-y-2 pt-4">
            <View className="flex flex-col  rounded-2xl bg-white dark:bg-n0 px-5 pb-5 pt-1 gap-y-4 ">
              <View className="flex-row items-center justify-between gap-x-3 ">
                <View className="flex-row items-start justify-start flex-1  ">
                  <View className="flex-row items-center justify-center   rounded-full bg-b50 p-2 mr-2 dark:bg-n50">
                    <PhWarningOctagonLight color="#613bff" size="16px" />
                  </View>
                  <View className="flex-wrap">
                    <Text className="font-semibold dark:text-white">
                      New Feature Alert!
                    </Text>
                    <Text className="text-sm text-n400 dark:text-n500 max-w-[95%] ">
                      New Feature Alert! Explore our latest updates for a better
                      experience.
                    </Text>
                  </View>
                </View>

                <PhCaretRight size="20px" color="#a6a6a6" />
              </View>
              <View className="flex-row items-center justify-between gap-x-3 dark:text-white">
                <Text className="text-xs">Today</Text>
                <View className="flex-1 border-b border-dashed border-n100 dark:border-n70"></View>
                <Text className="text-nowrap text-xs">09:40 AM</Text>
                <View className="flex-1 border-b border-dashed border-n100 dark:border-n70"></View>
              </View>
              <View className="flex-row items-center justify-between gap-x-3 ">
                <View className="flex-row items-start justify-start flex-1  ">
                  <View className="flex-row items-center justify-center   rounded-full bg-b50 p-2 mr-2 dark:bg-n50">
                    <PhShieldCheck color="#613bff" size="16px" />
                  </View>
                  <View className="flex-wrap">
                    <Text className="font-semibold dark:text-white">
                      Enable 2-Factor Authentication
                    </Text>
                    <Text className="text-sm text-n400 dark:text-n500 max-w-[98%] ">
                      Enhance your account security by enabling 2-Factor
                      Authentication today.
                    </Text>
                  </View>
                </View>

                <PhCaretRight size="20px" color="#a6a6a6" />
              </View>
            </View>
            <View className="flex flex-col  rounded-2xl bg-white dark:bg-n0 p-5  ">
              <View className="flex-row items-center justify-between gap-x-3 ">
                <View className="flex-row items-start justify-start flex-1  ">
                  <View className="flex-row items-center justify-center   rounded-full bg-b50 p-2 mr-2 dark:bg-n50">
                    <PhAirplaneTilt color="#613bff" size="16px" />
                  </View>
                  <View className="flex-wrap">
                    <Text className="font-semibold dark:text-white">
                      Flight Update
                    </Text>
                    <Text className="text-sm text-n400 dark:text-n500 max-w-[95%] ">
                      Your schedule has changed. Check new departure time.
                    </Text>
                  </View>
                </View>

                <PhCaretRight size="20px" color="#a6a6a6" />
              </View>
            </View>
            <View className="flex flex-col  rounded-2xl bg-white dark:bg-n0 px-5 pb-5 pt-1 gap-y-4 ">
              <View className="flex-row items-center justify-between gap-x-3 ">
                <View className="flex-row items-start justify-start flex-1  ">
                  <View className="flex-row items-center justify-center   rounded-full bg-b50 p-2 mr-2 dark:bg-n50">
                    <PhWarningOctagonLight color="#613bff" size="16px" />
                  </View>
                  <View className="flex-wrap">
                    <Text className="font-semibold dark:text-white">
                      Exclusive Offer Unlocked!
                    </Text>
                    <Text className="text-sm text-n400 dark:text-n500 max-w-[95%] ">
                      Exclusive Offer Unlocked! Enjoy special discounts on your
                      next booking.
                    </Text>
                  </View>
                </View>

                <PhCaretRight size="20px" color="#a6a6a6" />
              </View>
              <View className="flex-row items-center justify-between gap-x-3 dark:text-white">
                <Text className="text-xs">Today</Text>
                <View className="flex-1 border-b border-dashed border-n100 dark:border-n70"></View>
                <Text className="text-nowrap text-xs">09:40 AM</Text>
                <View className="flex-1 border-b border-dashed border-n100 dark:border-n70"></View>
              </View>
              <View className="flex-row items-center justify-between gap-x-3 ">
                <View className="flex-row items-start justify-start flex-1  ">
                  <View className="flex-row items-center justify-center   rounded-full bg-b50 p-2 mr-2 dark:bg-n50">
                    <PhShieldCheck color="#613bff" size="16px" />
                  </View>
                  <View className="flex-wrap">
                    <Text className="font-semibold dark:text-white">
                      Multiple Payment Update
                    </Text>
                    <Text className="text-sm text-n400 dark:text-n500 max-w-[98%] ">
                      Enjoy flexible options for a seamless and secure
                      transaction.
                    </Text>
                  </View>
                </View>

                <PhCaretRight size="20px" color="#a6a6a6" />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Notifications;

const styles = StyleSheet.create({});

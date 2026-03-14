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
import flightPackageBg from "@/assets/images/flight-package-details-bg.png";
import countryLogo1 from "@/assets/images/country-logo-1.png";
import { PhBagSimple } from "@/assets/icons/BagSimple";
import { PhMapPin } from "@/assets/icons/MapPin";
import { PhXCircle } from "@/assets/icons/XCircle";
import { PhCalendar } from "@/assets/icons/Calendar";
import { PhPopcorn } from "@/assets/icons/PopCorn";
import { PhWifiHigh } from "@/assets/icons/WifiHigh";
import { PhLaptop } from "@/assets/icons/Laptop";
import { PhPlug } from "@/assets/icons/Plug";
import { useColorScheme } from "nativewind";

const FlightPackageDetails = () => {
  const [acitveTab, setActiveTab] = useState(0);
  const { colorScheme } = useColorScheme();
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
          <PageTitle pageName="Details" />
        </View>
        <View className=" flex-row items-center justify-between gap-x-2 text-center px-6 pb-16 pt-4">
          {["Flight", "Refund Info", "Reschedule"].map((item, idx) => (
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

        <View className="px-6 pt-6 pb-6">
          {acitveTab === 0 && (
            <View className="flex-row justify-start  rounded-3xl bg-white p-5 dark:bg-n0">
              <View className="flex flex-col justify-between text-center">
                <View className="flex  flex-col justify-start">
                  <Text className="text-2xl font-semibold dark:text-white">
                    09:00
                  </Text>
                  <Text className="pt-2 text-sm text-n400 dark:text-n500">
                    LDN
                  </Text>
                </View>
                <Text className="flex flex-col justify-center pt-2 text-sm text-n400 dark:text-n500">
                  3h 10 Min
                </Text>
                <View className="flex flex-col justify-end">
                  <Text className="text-2xl font-semibold dark:text-white">
                    12:00
                  </Text>
                  <Text className="pt-2 text-sm text-n400 dark:text-n500">
                    JTR
                  </Text>
                </View>
              </View>
              <View className="px-1">
                <Image source={flightPackageBg} />
              </View>
              <View className="flex-1">
                <View className="flex flex-col pb-6">
                  <Text className="text-2xl font-semibold dark:text-white">
                    London (LDN), UK
                  </Text>
                  <Text className="text-sm text-n400 dark:text-n500 py-1">
                    London City Airport (LCY)
                  </Text>
                  <Text className="text-sm text-n400 dark:text-n500">
                    Terminal 2
                  </Text>
                </View>
                <View className="rounded-2xl bg-b50 p-3 dark:bg-n50">
                  <View className="flex-row items-center justify-start ">
                    <Image source={countryLogo1} className="w-8 h-8" />

                    <Text className="font-semibold pl-2 dark:text-white">
                      Emirates
                    </Text>
                  </View>
                  <View className="flex-row items-center justify-start  pb-4 pt-3">
                    <Text className="text-sm text-n400 dark:text-n500">
                      EK109
                    </Text>
                    <Text className="w-1 h-1 mx-2 rounded-full bg-p1"></Text>
                    <Text className="text-sm text-n400 dark:text-n500">
                      EK109
                    </Text>
                  </View>
                  <View className="flex flex-col gap-y-4 border-y border-dashed border-n100 pb-3 pt-4 text-[13px] dark:border-n40">
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 ">
                        <PhBagSimple
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Cabin Bag
                        </Text>
                      </View>
                      <Text className="font-medium dark:text-white">
                        $56 up to 4 kg
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                        <PhMapPin
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Check in
                        </Text>
                      </View>
                      <Text className="font-medium dark:text-white">
                        $78 up to 10 kgs
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                        <PhXCircle
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Cancellation
                        </Text>
                      </View>
                      <Text className="font-medium dark:text-white">
                        Refundable
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                        <PhCalendar
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Date change
                        </Text>
                      </View>
                      <Text className="font-medium dark:text-white">
                        Fee starting $45
                      </Text>
                    </View>
                  </View>
                  <View className="flex w-full flex-col gap-3 pt-4 text-[13px]">
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                        <PhPopcorn
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Meal Available
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                        <PhLaptop
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Entertainment Available
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                        <PhWifiHigh
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Wi-Fi Available
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center justify-start gap-1 text-n400 dark:text-n500">
                        <PhPlug
                          color={colorScheme === "dark" ? "white" : ""}
                          size="16px"
                        />
                        <Text className="text-n400 dark:text-n500">
                          Power/USB Port Available
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View className="flex flex-col gap-2 pt-6">
                  <Text className="text-2xl font-semibold dark:text-white">
                    Santorini, Greece
                  </Text>
                  <Text className="text-sm text-n400 dark:text-n500">
                    Naxos Island National Airport
                  </Text>
                </View>
              </View>
            </View>
          )}

          {acitveTab === 1 && (
            <View className="flex flex-col gap-y-4 rounded-3xl bg-white p-5 dark:bg-n0">
              <Text className="text-lg font-semibold dark:text-white">
                Refundable
              </Text>
              <View className="border-y border-dashed border-n100 py-4 dark:border-n70">
                <Text className="font-semibold dark:text-white">
                  1. Easy Refunds, Hassle-Free Process
                </Text>
                <Text className="pt-4 text-sm text-n400 dark:text-n500">
                  Plans change, and we’re here to help. Our easy refund process
                  is designed to give you peace of mind. Simply navigate to your
                  booking details to check your eligibility and request a refund
                  in just a few steps. Refunds depend on your ticket type and
                  the airline's terms, but we’ll guide you through every step.
                  If you need any assistance, our support team is available 24/7
                  to answer your questions and help process your refund as
                  quickly as possible.
                </Text>
              </View>
              <View className="border-b border-dashed border-n100 pb-4 dark:border-n70">
                <Text className="font-semibold dark:text-white">
                  2. Quick and Transparent Refund Process
                </Text>
                <Text className="pt-4 text-sm text-n400 dark:text-n500">
                  Unexpected changes? No problem. Our straightforward refund
                  process makes it easy to get your money back when plans
                  change. Depending on your ticket type and the airline’s
                  policies, you can initiate a refund directly in the app. We
                  strive for complete transparency, so you’ll know exactly what
                  to expect. For any questions or support, our dedicated team is
                  always ready to help, ensuring your refund is processed
                  smoothly and swiftly.
                </Text>
              </View>
              <View className="">
                <Text className="font-semibold dark:text-white">
                  3. Flexible Refunds for Changing Plans
                </Text>
                <Text className="pt-4 text-sm text-n400 dark:text-n500">
                  Life happens, and we understand. Our flexible refund policy
                  allows you to easily cancel and request a refund when plans
                  change. Check your booking details for specific eligibility
                  based on your ticket and airline. The process is simple, and
                  we’re here to guide you every step of the way. Need more
                  assistance? Contact our 24/7 customer support for quick help
                  and answers to your refund-related questions.
                </Text>
              </View>
            </View>
          )}

          {acitveTab === 2 && (
            <View className="flex flex-col gap-y-4 rounded-3xl bg-white p-5 dark:bg-n0">
              <Text className="text-lg font-semibold dark:text-white">
                Reschedule Information
              </Text>
              <View className="border-y border-dashed border-n100 py-4 dark:border-n70">
                <Text className="pb-2 font-semibold dark:text-white">
                  How to Reschedule Your Flight:
                </Text>
                <View className="flex list-decimal flex-col gap-y-2">
                  <Text className="text-sm font-semibold dark:text-white">
                    1) Access Your Booking:
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      Log in to your account or use your booking reference and
                      last name to access your flight details.
                    </Text>
                  </Text>
                  <Text className="text-sm font-semibold dark:text-white">
                    2) Select New Dates:
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      Choose your preferred new travel date(s) and time(s).
                      Flight availability and fare differences may apply.
                    </Text>
                  </Text>
                  <Text className="text-sm font-semibold dark:text-white">
                    3) Review Fare Differences:
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      If your new flight has a higher fare, the difference will
                      be added to the total cost. If it's lower, the balance
                      will be refunded or credited.
                    </Text>
                  </Text>
                  <Text className="text-sm font-semibold dark:text-white">
                    4) Confirm Changes:
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      Once you're satisfied with your new selection, confirm the
                      changes. You will receive a confirmation email with your
                      updated flight details.
                    </Text>
                  </Text>
                </View>
              </View>
              <View className="border-b border-dashed border-n100 pb-4 dark:border-n70">
                <Text className="pb-2 font-semibold dark:text-white">
                  Important Notes:
                </Text>
                <View className="flex list-decimal flex-col gap-2">
                  <Text className="text-sm font-semibold dark:text-white">
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      1) Rescheduling is subject to availability and airline
                      policies.
                    </Text>
                  </Text>
                  <Text className="text-sm font-semibold dark:text-white">
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      2) Fees may apply, depending on the airline and fare
                      class.
                    </Text>
                  </Text>
                  <Text className="text-sm font-semibold dark:text-white">
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      3) We’re committed to ensuring your travel experience
                      remains flexible and hassle-free.
                    </Text>
                  </Text>
                </View>
              </View>
              <View className="">
                <Text className="pb-2 font-semibold dark:text-white">
                  Important Considerations:
                </Text>
                <View className="flex list-decimal flex-col gap-y-2">
                  <Text className="text-sm font-semibold dark:text-white">
                    1) Availability:
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      All reschedules are subject to seat availability on the
                      new flight dates. We recommend booking changes as early as
                      possible to secure your preferred schedule.
                    </Text>
                  </Text>
                  <Text className="text-sm font-semibold dark:text-white">
                    2) Booking Restrictions:
                    <Text className="text-[13px] text-n400 dark:text-n500">
                      Some promotional or economy-class tickets may have
                      restrictions on changes. Please refer to your booking
                      conditions or contact customer support for clarification.
                    </Text>
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default FlightPackageDetails;

const styles = StyleSheet.create({});

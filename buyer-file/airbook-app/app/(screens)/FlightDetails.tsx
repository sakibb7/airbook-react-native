import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import topBgBackground2 from "@/assets/images/top-bg-shape2.png";
import { EvilIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { PhHeartStraight } from "@/assets/icons/HeartIcon";
import { flightsData } from "@/constants/data";
import FlightCard from "@/components/cards/FlightCard";
import { PhAirplaneTilt } from "@/assets/icons/AirplaneTilt";
import illus from "@/assets/images/fligh-amenities-illus.png";
import { PhArrowUUpRight } from "@/assets/icons/ArrowUUpRight";
import { PhBagSimple } from "@/assets/icons/BagSimple";
import { PhMapPin } from "@/assets/icons/MapPin";
import { PhXCircle } from "@/assets/icons/XCircle";
import { PhCalendar } from "@/assets/icons/Calendar";
import { PhPopcorn } from "@/assets/icons/PopCorn";
import { PhLaptop } from "@/assets/icons/Laptop";
import { PhWifiHigh } from "@/assets/icons/WifiHigh";
import { PhPlug } from "@/assets/icons/Plug";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import { useColorScheme } from "nativewind";

const FlightDetails = () => {
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-28">
          <View className=" absolute top-0 left-0 right-0   ">
            <Image source={topBgBackground2} className="w-full h-[209px]  " />
          </View>
          <View className=" px-6 pt-14 flex-row justify-between items-center ">
            <View className="flex-row justify-start items-center gap-x-6">
              <Pressable onPress={() => router.back()}>
                <Text className="bg-white rounded-full flex-row justify-center items-center w-8 h-8">
                  <EvilIcons name="chevron-left" size={32} color="black" />
                </Text>
              </Pressable>

              <View className="  ">
                <Text
                  className="text-[28px] text-white"
                  style={{ fontFamily: "Lato_700Bold" }}
                >
                  Flight Details
                </Text>
              </View>
            </View>

            <View>
              <Pressable className="flex items-center  justify-center rounded-full border border-white p-2 text-white">
                <PhHeartStraight color="white" size="16px" />
              </Pressable>
            </View>
          </View>
        </View>
        <View
          className="bg-b50 -mt-10  dark:bg-n50 rounded-t-3xl pb-2"
          style={{ zIndex: 2 }}
        >
          <View className="flex flex-col px-6 pt-8 -mt-20 ">
            {flightsData.slice(2, 3).map((flight, idx) => (
              <FlightCard {...flight} key={`${idx}`} />
            ))}
          </View>
        </View>
        <View className="px-6 pb-28">
          <View className="mt-2 rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="text-lg font-semibold dark:text-white">
              Flight Amenities
            </Text>
            <View className="mt-5 rounded-2xl bg-b50 p-4 dark:bg-n50">
              <View className="flex-row items-center justify-between pb-3">
                <View className="flex-row items-center justify-start gap-x-2">
                  <PhAirplaneTilt color="#613bff" size="24px" type="bold" />
                  <Text className="text-[13px] font-semibold dark:text-white">
                    Original
                  </Text>
                </View>
                <Text className="font-semibold text-p1">
                  $1,700,00
                  <Text className="text-xs font-normal text-n400">/pax</Text>
                </Text>
              </View>
              <View className="flex-row items-center justify-start  border-y border-dashed border-n100 py-3 dark:border-n70">
                <Image source={illus} />
                <View className="flex  flex-col gap-y-5 pl-5 flex-1">
                  <View className="flex-row items-start justify-between">
                    <View className="">
                      <Text className="text-lg font-bold dark:text-white">
                        9.00 am
                      </Text>
                      <Text className="pt-1 text-xs text-n400 dark:text-n500">
                        London City Airport (LCY)
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-start gap-x-1">
                      <PhArrowUUpRight color="#613bff" size="20px" />

                      <Text className="text-[13px] dark:text-white">
                        Non - stop
                      </Text>
                    </View>
                  </View>
                  <View className="flex-row items-start justify-between">
                    <View className="">
                      <Text className="text-lg font-bold dark:text-white">
                        12:00 pm
                      </Text>
                      <Text className="pt-1 text-xs text-n400 dark:text-n500">
                        Naxos Island National Airport (JNX)
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-start gap-x-1">
                      <Text className="text-[13px] text-n400 dark:text-n500">
                        Santorini
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View className="flex-row items-center justify-between pt-3">
                <View className="flex flex-col gap-y-1">
                  <Text className="text-xs text-n400 dark:text-n500">Gate</Text>
                  <Text className="text-lg font-bold dark:text-white">A12</Text>
                </View>
                <View className="h-6 w-px border-r border-dashed border-n100"></View>
                <View className=" flex-col gap-y-1">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Flight Number
                  </Text>
                  <Text className="text-lg font-bold dark:text-white">
                    EK109
                  </Text>
                </View>
                <View className="h-6 w-px border-r border-dashed border-n100"></View>
                <View className="flex flex-col gap-y-1">
                  <Text className="text-xs text-n400 dark:text-n500">
                    Class
                  </Text>
                  <Text className="text-lg font-bold dark:text-white">
                    Business
                  </Text>
                </View>
              </View>
            </View>
            <View className="flex flex-col gap-3 border-b border-dashed border-n100 pb-3 pt-5 text-[13px] font-semibold dark:border-n70">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1">
                  <PhBagSimple
                    color={colorScheme === "dark" ? "white" : ""}
                    size="16px"
                  />
                  <Text className="text-n400 dark:text-n500">Cabin Bag</Text>
                </View>
                <Text className="text-n400 dark:text-n500">$56 up to 4 kg</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1">
                  <PhMapPin
                    color={colorScheme === "dark" ? "white" : ""}
                    size="16px"
                  />
                  <Text className="text-n400 dark:text-n500">Check in</Text>
                </View>
                <Text className="text-n400 dark:text-n500">
                  $78 up to 10 kgs
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1">
                  <PhXCircle
                    color={colorScheme === "dark" ? "white" : ""}
                    size="16px"
                  />
                  <Text className="text-n400 dark:text-n500">Cancellation</Text>
                </View>
                <Text className="text-n400 dark:text-n500">Refundable</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1">
                  <PhCalendar
                    color={colorScheme === "dark" ? "white" : ""}
                    size="16px"
                  />
                  <Text className="text-n400 dark:text-n500">Date change</Text>
                </View>
                <Text className="text-n400 dark:text-n500">
                  Fee starting $45
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between pt-3">
              <View className="flex-row items-center justify-start">
                <PhPopcorn
                  color={colorScheme === "dark" ? "white" : ""}
                  size="16px"
                />
                <PhLaptop
                  color={colorScheme === "dark" ? "white" : ""}
                  size="16px"
                />
                <PhWifiHigh
                  color={colorScheme === "dark" ? "white" : ""}
                  size="16px"
                />
                <PhPlug
                  color={colorScheme === "dark" ? "white" : ""}
                  size="16px"
                />
              </View>
              <Pressable
                onPress={() => router.push("FlightPackageDetails" as any)}
                className="flex-row items-center justify-end "
              >
                <Text className="text-sm font-semibold text-p1">Details</Text>

                <PhCaretRight color="#613bff" size="16px" />
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className=" absolute bottom-0 left-0 right-0">
        <View className="flex-row items-center justify-between rounded-t-3xl bg-white p-6 dark:bg-n6">
          <View className="w-1/2">
            <Text className="text-nowrap text-sm font-semibold text-n400 dark:text-n500">
              Total price: 1 person
            </Text>
            <Text className="text-2xl font-bold dark:text-white text-p1">
              $1,700,00
            </Text>
          </View>
          <Pressable
            className="w-1/2"
            onPress={() => router.push("/FillInDetails" as any)}
          >
            <Text className="block  rounded-lg bg-p1 py-3 text-center font-semibold text-white">
              Continue
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default FlightDetails;

const styles = StyleSheet.create({});

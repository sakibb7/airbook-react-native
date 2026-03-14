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
import { flightsData } from "@/constants/data";
import FlightCard from "@/components/cards/FlightCard";
import { PhAirplaneTilt } from "@/assets/icons/AirplaneTilt";
import { PhArrowUUpRight } from "@/assets/icons/ArrowUUpRight";
import { PhBagSimple } from "@/assets/icons/BagSimple";
import { PhMapPin } from "@/assets/icons/MapPin";
import { PhXCircle } from "@/assets/icons/XCircle";
import { PhCalendar } from "@/assets/icons/Calendar";
import { PhPopcorn } from "@/assets/icons/PopCorn";
import { PhLaptop } from "@/assets/icons/Laptop";
import { PhWifiHigh } from "@/assets/icons/WifiHigh";
import { PhPlug } from "@/assets/icons/Plug";
import { router } from "expo-router";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import illus from "@/assets/images/fligh-amenities-illus.png";
import BottomLink from "@/components/Buttons/BottomLink";
import { PhCaretDown } from "@/assets/icons/CaretDown";
import { useColorScheme } from "nativewind";

const FillInDetails = () => {
  const [showPassengerModal, setShowPassengerModal] = useState(false);
  const [selectedPassenger, setSelectedPassenger] = useState("Passenger");
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-24">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full " />
          </View>
          <PageTitle pageName="Fill In Details" />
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
          <View className="mt-2 rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="border-b dark:text-white border-dashed border-n100 pb-3 text-lg font-semibold dark:border-n70">
              Contact Details
            </Text>
            <View className="pt-3">
              <Text className="text-[13px] font-semibold dark:text-white">
                Jhon Smith
              </Text>
              <View className="flex-row items-center justify-start text-xs ">
                <Text className="text-n400 dark:text-n500">
                  example@gmail.com
                </Text>
                <Text className="block w-1 h-1 rounded-full bg-p1 mx-2"></Text>
                <Text className="text-n400 dark:text-n500">+885341354664</Text>
              </View>
            </View>
          </View>
          <Pressable
            onPress={() => router.push("/SelectSeat" as any)}
            className="mt-2 flex-row items-center justify-between rounded-3xl bg-white p-5 dark:bg-n0"
          >
            <Text className="text-lg font-semibold dark:border-n70 dark:text-white">
              Seat Number
            </Text>
            <PhCaretRight color="" size="20px" />
          </Pressable>
          <View
            className="mt-2 rounded-3xl bg-white p-5 dark:bg-n0"
            style={{ zIndex: 2 }}
          >
            <Text className="border-b border-dashed dark:text-white border-n100 pb-3 text-lg font-semibold dark:border-n70">
              Passenger(s) Details
            </Text>
            <View className="w-full">
              <Text className="pb-2 pt-3 text-sm font-semibold dark:text-white">
                Passenger(s)
              </Text>
              <View className="relative">
                <Pressable
                  onPress={() => setShowPassengerModal((prev) => !prev)}
                  className=" flex-row items-center justify-between rounded-xl border-x border-b-2 border-t border-n50 bg-white p-3.5  dark:border-n400 dark:bg-n0 "
                >
                  <Text className=" text-sm  text-n50 dark:text-white">
                    {selectedPassenger}
                  </Text>

                  <PhCaretDown
                    color={colorScheme === "dark" ? "white" : ""}
                    size="20px"
                  />
                </Pressable>
                <View
                  className={` left-0 right-0 top-14 max-h-40    rounded-md bg-n0   dark:border dark:border-p1 ${
                    showPassengerModal ? "absolute" : "hidden"
                  }`}
                >
                  <View className="flex flex-col gap-y-1 p-4">
                    {["Mr Nayeem", "Mohammd Sakib", "Mohammad Tohab"].map(
                      (passenger, idx) => (
                        <Text
                          onPress={() => {
                            setSelectedPassenger(passenger);
                            setShowPassengerModal((prev) => !prev);
                          }}
                          key={idx}
                          className="text-white"
                        >
                          {passenger}
                        </Text>
                      )
                    )}
                  </View>
                </View>
              </View>
            </View>
          </View>
          <View className="mt-2 rounded-3xl bg-white p-5 dark:bg-n0">
            <Text className="border-b border-dashed border-n100 dark:text-white pb-3 text-lg font-semibold dark:border-n70">
              Price Details
            </Text>
            <View className="flex flex-col gap-y-3 border-b border-dashed border-n100 pb-3 pt-5 text-[13px] font-semibold dark:border-n70">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-1 0">
                  <PhBagSimple color="" size="16px" />
                  <Text className="text-n400 dark:text-n50">
                    Emirates (Adult) x1
                  </Text>
                </View>
                <Text className=" font-medium text-n400 dark:text-n50">
                  $1,700,00
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1 text-n400 dark:text-n500">
                  <PhMapPin color="" size="16px" />
                  <Text className="text-n400 dark:text-n50">
                    Travel Insurance
                  </Text>
                </View>
                <Text className=" font-medium text-n400 dark:text-n50">
                  $40.00
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center justify-start gap-x-1 text-n400 dark:text-n500">
                  <PhXCircle color="" size="16px" />
                  <Text className="text-n400 dark:text-n50">Tax</Text>
                </View>
                <Text className=" font-medium text-n400 dark:text-n50">
                  $20.00
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between pt-3 font-semibold">
              <Text className="text-n400 dark:text-n50">Total</Text>
              <Text className=" font-medium text-n400 dark:text-n50">
                $1760.00
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/PaymentConfirmation" />
    </View>
  );
};

export default FillInDetails;

const styles = StyleSheet.create({});

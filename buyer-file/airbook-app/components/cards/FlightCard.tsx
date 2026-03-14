import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { PhCalendar } from "@/assets/icons/Calendar";
import { PhClock } from "@/assets/icons/Clock";
import planePrimaryIllus from "@/assets/images/plane-primary-illus.png";
import { router } from "expo-router";

type PropsData = {
  airlineLogo: any;
  airline: string;
  price: number;
  pricePer: string;
  departureCode: string;
  departureTime: string;
  departureCity: string;
  arrivalCode: string;
  arrivalTime: string;
  arrivalCity: string;
  date: string;
  duration: string;
  flightClass: string;
};

const FlightCard = ({
  airlineLogo,
  airline,
  price,
  pricePer,
  departureCode,
  departureTime,
  departureCity,
  arrivalCode,
  arrivalTime,
  arrivalCity,
  date,
  duration,
  flightClass,
}: PropsData) => {
  return (
    <Pressable
      onPress={() => router.push("/FlightDetails" as any)}
      className="rounded-3xl bg-white p-5 dark:bg-n0 mt-2"
    >
      <View className="flex-row items-center justify-between pb-4">
        <View className="flex-row items-center justify-start gap-x-2">
          <Image source={airlineLogo} />
          <Text className="font-medium text-xl dark:text-white">{airline}</Text>
        </View>
        <View className="flex-row justify-start items-center gap-x-1">
          <Text className="font-semibold text-p1 text-base">${price}</Text>
          <Text className="text-xs font-normal text-n400">{pricePer}</Text>
        </View>
      </View>
      <View className="flex-row items-center justify-between border-y border-dashed border-n100 py-4 dark:border-n70">
        <View className="">
          <Text className="pt-2 text-sm text-n400 dark:text-n500">
            {departureCode}
          </Text>
          <Text className="text-3xl font-bold dark:text-white">
            {departureTime}
          </Text>
          <Text className="pt-2 text-sm text-n400 dark:text-n500">
            {departureCity}
          </Text>
        </View>
        <View className="">
          <Image source={planePrimaryIllus} />
          <Text className="-mt-1 flex text-center items-center justify-center text-xs text-n400 dark:text-n500">
            {flightClass}
          </Text>
        </View>
        <View className="flex flex-col  items-end">
          <Text className="pt-2 text-sm text-n400 dark:text-n500 ">
            {arrivalCode}
          </Text>
          <Text className="text-3xl font-bold dark:text-white">
            {arrivalTime}
          </Text>
          <Text className="pt-2 text-sm text-n400 dark:text-n500">
            {arrivalCity}
          </Text>
        </View>
      </View>
      <View className="flex-row items-center justify-start gap-x-4 pt-4">
        <View className="flex-row items-center justify-start gap-x-2">
          <PhCalendar color="#613bff" size="16px" />

          <Text className="text-sm text-n400 dark:text-n500">{date}</Text>
        </View>
        <View className="flex-row items-center justify-start gap-x-2">
          <PhClock color="#613bff" size="16px" />

          <Text className="text-sm text-n400 dark:text-n500">{duration}</Text>
        </View>
      </View>
    </Pressable>
  );
};

export default FlightCard;

const styles = StyleSheet.create({});

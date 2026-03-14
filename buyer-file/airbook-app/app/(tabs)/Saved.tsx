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
import topBgBackground from "@/assets/images/top-bg-shape2.png";
import { carData, flightsData, hotelData } from "@/constants/data";
import { router } from "expo-router";
import { PhStarFill } from "@/assets/icons/StarIcon";
import FlightCard from "@/components/cards/FlightCard";
import { PhHeartStraight } from "@/assets/icons/HeartIcon";
import { useColorScheme } from "nativewind";

const Saved = () => {
  const [activeTab, setActiveTab] = useState(0);
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full  " />
          </View>
          <PageTitle pageName="Saved Items" hideBackBautton={true} />
        </View>
        <View className=" flex-row items-center justify-between gap-x-2 text-center px-6 pb-16 ">
          {["Flight", "Hotel", "Car"].map((item, idx) => (
            <Pressable
              key={`${idx}`}
              className={`flex-1  rounded-full  py-2   ${
                activeTab === idx ? "bg-white " : "bg-b200"
              }`}
              onPress={() => setActiveTab(idx)}
            >
              <Text
                className={`text-sm font-semibold   text-center ${
                  activeTab === idx ? "text-p1 " : "text-white"
                }`}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <View className="px-6 pb-16">
          {activeTab === 0 &&
            flightsData
              .slice(2, 5)
              .map((flight, idx) => <FlightCard {...flight} key={`${idx}`} />)}
          {activeTab === 1 && (
            <View className="flex flex-col gap-y-2 ">
              {hotelData.map(
                ({ id, name, image, price, rating, location, phone }) => (
                  <Pressable
                    key={`${id}`}
                    className="rounded-2xl bg-white dark:bg-n0 p-5"
                    onPress={() => router.push("/HotelDetails" as any)}
                  >
                    <View className="flex-row justify-center items-center  ">
                      <Image source={image} className="rounded-2xl w-full" />
                    </View>
                    <View className="flex-row items-center justify-between pt-2">
                      <Text className="font-semibold text-base dark:text-white">
                        {name}
                      </Text>
                      <Text className="flex-row justify-start items-center gap-x-1 ">
                        <Text className="font-semibold text-p1 text-base">
                          ${price}
                        </Text>
                        <Text className="text-xs font-normal text-n400 dark:text-n500">
                          /night
                        </Text>
                      </Text>
                    </View>
                    <View className="flex-row items-end justify-between">
                      <View className="gap-x-1 pt-1 text-sm ">
                        <Text className="text-n400 dark:text-n500">
                          {location}
                        </Text>
                        <Text className="pt-0.5 text-n400 dark:text-n500">
                          {phone}
                        </Text>
                      </View>
                      <View className="flex-row items-center justify-start gap-x-2 text-p1">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <PhStarFill
                            key={`${idx}`}
                            color="#613bff"
                            size="12px"
                          />
                        ))}
                      </View>
                    </View>
                  </Pressable>
                )
              )}
            </View>
          )}
          {activeTab === 2 && (
            <View className="flex flex-col gap-y-2">
              {carData.map(
                ({
                  id,
                  name,
                  image,
                  pricePerDay,
                  distance,
                  type,
                  rating,
                  label,
                }) => (
                  <Pressable
                    key={`${id}`}
                    className="rounded-2xl bg-white p-5 dark:bg-n0"
                  >
                    <View className="relative rounded-xl bg-b50 text-white dark:bg-n50">
                      <View className="absolute left-2 top-2 flex-row items-center justify-start gap-2">
                        <View className="flex-row w-10 h-10 items-center justify-center rounded-full bg-b200">
                          <Text className="   text-sm text-white ">
                            {label}
                          </Text>
                        </View>
                        <Text className="text-sm text-n400 dark:text-n500">
                          {distance}
                        </Text>
                      </View>
                      <View className="absolute right-2 top-2 flex w-7 h-7 cursor-pointer items-center justify-center rounded-full bg-white  dark:bg-n0 dark:text-white">
                        <PhHeartStraight
                          color={colorScheme === "dark" ? "#fff" : "black"}
                          size="16px"
                        />
                      </View>
                      <Image source={image} className="rounded-2xl" />
                    </View>
                    <View className="flex-row items-center justify-between pt-4">
                      <Text className="font-semibold text-base dark:text-white">
                        {name}
                      </Text>
                      <View className="flex-row justify-start items-center gap-x-1">
                        <Text className="font-semibold text-p1 text-base">
                          ${pricePerDay}
                        </Text>
                        <Text className="text-xs font-normal text-n400 dark:text-n500">
                          /day
                        </Text>
                      </View>
                    </View>
                    <View className="flex-row items-end justify-between">
                      <View className="gap-1 pt-1 text-sm ">
                        <Text className="text-n400 dark:text-n500">{type}</Text>
                      </View>
                      <View className="flex-row items-center justify-start gap-x-2 text-p1">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <PhStarFill
                            key={`${idx}`}
                            color="#613bff"
                            size="12px"
                          />
                        ))}
                      </View>
                    </View>
                  </Pressable>
                )
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default Saved;

const styles = StyleSheet.create({});

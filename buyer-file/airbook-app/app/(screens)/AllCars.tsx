import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import { PhStarFill } from "@/assets/icons/StarIcon";
import {
  airlinesData,
  carData,
  filterAmenities,
  filterPreferences,
  filterReschedule,
  filterSeatClass,
  sortItems,
} from "@/constants/data";
import { router } from "expo-router";
import { PhArrowsDownUp } from "@/assets/icons/ArrowsDownUp";
import { PhFunnel } from "@/assets/icons/Funnel";
import { PhRadioButton } from "@/assets/icons/RadioButton";
import { PhSunHorizon } from "@/assets/icons/SunHorizon";
import { MdiCheck } from "@/assets/icons/Check";
import { TablerSunHigh } from "@/assets/icons/Sun";
import { SolarCloudSun2Linear } from "@/assets/icons/Morning";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import RangeSlider from "@/components/ui/RangeSlider";
import { PhX } from "@/assets/icons/XIcon";
import { useColorScheme } from "nativewind";
import { PhHeartStraight } from "@/assets/icons/HeartIcon";

const AllHotels = () => {
  const MIN_DEFAULT = 50;
  const MAX_DEFAULT = 500;
  const [minValue, setMinValue] = useState(MIN_DEFAULT);
  const [maxValue, setMaxValue] = useState(MAX_DEFAULT);
  const [sortModal, setSortModal] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const { colorScheme } = useColorScheme();
  const [sortBy, setSortBy] = useState(0);
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground2} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="All Cars" />
        </View>
        <View className="flex flex-col gap-y-2 px-6 pb-6">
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
                onPress={() => router.push("/CarDetails" as any)}
                className="rounded-2xl bg-white p-5 dark:bg-n0"
              >
                <View className="relative rounded-xl bg-b50 text-white dark:bg-n50">
                  <View className="absolute left-2 top-2 flex-row items-center justify-start gap-2">
                    <View className="flex-row w-10 h-10 items-center justify-center rounded-full bg-b200">
                      <Text className="   text-sm text-white ">{label}</Text>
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
                    <Text className="text-xs font-normal text-n400 dark:text-?n500">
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
                      <PhStarFill key={`${idx}`} color="#613bff" size="12px" />
                    ))}
                  </View>
                </View>
              </Pressable>
            )
          )}
        </View>
      </ScrollView>
      <View className="fixed bottom-14 left-0 right-0 z-20 flex-row items-center justify-center">
        <View className=" flex-row items-center justify-center  rounded-full bg-p1 py-2 font-semibold dark:border dark:border-p1 dark:bg-n0 px-4">
          <Pressable
            onPress={() => setSortModal(true)}
            className=" flex-row items-center justify-center gap-x-1 "
          >
            <PhArrowsDownUp color="white" size="20px" />

            <Text className="text-white">Sort By</Text>
          </Pressable>
          <View className="h-3.5 w-px border-r border-dashed border-white mx-4"></View>
          <Pressable
            onPress={() => setFilterModal(true)}
            className=" flex-row items-center justify-center gap-x-1 "
          >
            <PhFunnel color="white" size="20px" />
            <Text className="text-white">Filter</Text>
          </Pressable>
        </View>
      </View>

      <Modal visible={sortModal} transparent={true}>
        <View
          className="h-full justify-end items-center"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="relative w-full overflow-y-auto rounded-t-3xl bg-b50 dark:bg-n50">
            <View className="px-6 py-8">
              <View className="flex flex-col items-center justify-center gap-y-3 pb-7">
                <Text className="w-full text-center text-3xl font-bold dark:text-white">
                  Sort
                </Text>
                <Text className="text-center0 text-n400 dark:text-n500">
                  Reset your access effortlessly and regain control
                </Text>
              </View>
              <View className=" flex flex-col gap-y-4 rounded-3xl bg-white p-5 dark:bg-n0">
                {sortItems.map((item, idx) => (
                  <Pressable
                    onPress={() => setSortBy(idx)}
                    key={`${idx}`}
                    className={`flex-row items-center justify-between border-b border-dashed border-n100  dark:border-n70 ${
                      sortItems.length - 1 === idx ? "border-0" : "pb-4"
                    }`}
                  >
                    <Text className="font-semibold dark:text-white">
                      {item}
                    </Text>

                    <PhRadioButton
                      color={sortBy === idx ? "#613bff" : "#A6A6A6"}
                      size="20px"
                      type={sortBy === idx ? "fill" : "default"}
                    />
                  </Pressable>
                ))}
              </View>
            </View>
            <View className="flex-row  items-center justify-between gap-x-2 rounded-t-2xl bg-white p-6 dark:bg-n0">
              <Pressable
                onPress={() => setSortModal(false)}
                className=" flex-1  rounded-lg border border-p1 py-3  "
              >
                <Text className="text-center font-semibold dark:text-white">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setSortModal(false)}
                className=" flex-1 rounded-lg bg-p1 py-3"
              >
                <Text className=" text-center font-semibold text-white">
                  Confirm
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={filterModal} transparent={true}>
        <View
          className="h-full justify-end items-center"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <ScrollView className="relative w-full overflow-y-auto bg-b50 dark:bg-n50">
            <View className="px-6 py-8">
              <View className="flex-row items-center justify-between border-b border-dashed border-n100 pb-4 dark:border-n70">
                <Text className=" text-center text-3xl font-bold dark:text-white">
                  Filter
                </Text>
                <Pressable
                  onPress={() => setFilterModal(false)}
                  className=" flex items-center justify-center rounded-full border border-n0 p-1 dark:border-white dark:text-white w-8 h-8 z-10"
                >
                  <PhX
                    color={colorScheme === "dark" ? "white" : ""}
                    size="16px"
                  />
                </Pressable>
              </View>
            </View>
            <View className="flex flex-col gap-2 px-6 pb-8">
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className="flex-row items-center justify-between pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Price Target
                  </Text>
                  <Text className="text-sm dark:text-white">
                    $1,700,00 - $2,000,00
                  </Text>
                </View>
                <View className="pb-2">
                  <GestureHandlerRootView className="py-2">
                    <RangeSlider
                      sliderWidth={300}
                      min={MIN_DEFAULT}
                      max={MAX_DEFAULT}
                      step={10}
                      onValueChange={(range: any) => {
                        setMinValue(range.min);
                        setMaxValue(range.max);
                      }}
                    />
                  </GestureHandlerRootView>
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className=" pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Airlines
                  </Text>
                </View>
                <View className=" flex flex-col gap-2">
                  {airlinesData.map((item, idx) => (
                    <View
                      key={`${item.id}`}
                      className=" flex-row  items-center justify-between rounded-xl border border-n40 p-3 dark:border-n70"
                    >
                      <View className="flex-row items-center justify-start gap-x-2">
                        <Image source={item.logo} />
                        <Text className="font-semibold dark:text-white">
                          {item.name}
                        </Text>
                      </View>
                      <PhRadioButton color="#a6a6a6" size="20px" />
                    </View>
                  ))}
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className="flex-row items-center justify-between pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Number of stops
                  </Text>
                  <Text className="text-sm dark:text-white">2h - 6h</Text>
                </View>
                <View className="flex-row items-center justify-between gap-x-2">
                  <Text className="flex-1 text-center rounded-xl border border-n40 py-2 font-semibold dark:border-n70 dark:text-white">
                    Direct
                  </Text>
                  <Text className="dark:text-white flex-1 text-center rounded-xl border border-p1 bg-b50 py-2 font-semibold dark:bg-n0">
                    1 Stop
                  </Text>
                  <Text className="dark:text-white flex-1 text-center rounded-xl border border-n40 py-2 font-semibold dark:border-n70">
                    Direct
                  </Text>
                </View>
                <View className="">
                  <View className="flex-row items-center justify-between py-5">
                    <Text className="text-xl font-semibold dark:text-white">
                      Stop Duration
                    </Text>
                    <Text className="text-sm">2h - 4h</Text>
                  </View>
                  <View className="pb-2">
                    <GestureHandlerRootView className="py-2">
                      <RangeSlider
                        sliderWidth={300}
                        min={MIN_DEFAULT}
                        max={MAX_DEFAULT}
                        step={10}
                        onValueChange={(range: any) => {
                          setMinValue(range.min);
                          setMaxValue(range.max);
                        }}
                      />
                    </GestureHandlerRootView>
                  </View>
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className=" pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Amenities
                  </Text>
                </View>
                <View className=" flex flex-col gap-2">
                  {filterAmenities.map((item, idx) => (
                    <View
                      key={`${idx}`}
                      className=" flex-row  items-center justify-between rounded-xl border border-n40 p-3 dark:border-n70"
                    >
                      <Text className="font-semibold dark:text-white">
                        {item}
                      </Text>

                      <PhRadioButton color="#a6a6a6" size="20px" />
                    </View>
                  ))}
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className="flex-row items-center justify-between pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Flight Duration
                  </Text>
                  <Text className="text-sm dark:text-white">3h - 4h</Text>
                </View>
                <View className="pb-2">
                  <GestureHandlerRootView className="py-2">
                    <RangeSlider
                      sliderWidth={300}
                      min={MIN_DEFAULT}
                      max={MAX_DEFAULT}
                      step={10}
                      onValueChange={(range: any) => {
                        setMinValue(range.min);
                        setMaxValue(range.max);
                      }}
                    />
                  </GestureHandlerRootView>
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className=" pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Flight Preference
                  </Text>
                </View>
                <View className=" flex flex-col gap-2">
                  {filterPreferences.map((item, idx) => (
                    <View
                      key={`${idx}`}
                      className=" flex-row items-center justify-between rounded-xl border border-n40 p-3 dark:border-n70"
                    >
                      <Text className="font-semibold dark:text-white">
                        {item}
                      </Text>

                      <PhRadioButton color="#a6a6a6" size="20px" />
                    </View>
                  ))}
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className=" pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Refund & Reschedule
                  </Text>
                </View>
                <View className=" flex flex-col gap-2">
                  {filterReschedule.map((item, idx) => (
                    <View
                      key={`${idx}`}
                      className=" flex-row items-center justify-between rounded-xl border border-n40 p-3 dark:border-n70"
                    >
                      <Text className="font-semibold dark:text-white">
                        {item}
                      </Text>

                      <PhRadioButton color="#a6a6a6" size="20px" />
                    </View>
                  ))}
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className=" pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Departure Time
                  </Text>
                </View>
                <View className="flex-row justify-between items-center flex-wrap ">
                  <View className="w-1/2 pr-1 pb-2">
                    <View className="  flex flex-col items-center justify-center rounded-2xl bg-b50 p-3 text-center dark:bg-n50">
                      <View className="">
                        <SolarCloudSun2Linear
                          size="28px"
                          color={colorScheme === "dark" ? "white" : "#090909"}
                        />
                      </View>
                      <Text className="pt-1 font-semibold dark:text-white">
                        Morning
                      </Text>
                      <Text className="text-xs text-n400 dark:text-n500">
                        (6.00 am - 10.00 am)
                      </Text>
                    </View>
                  </View>
                  <View className="pl-1 w-1/2 pb-2">
                    <View className="  flex flex-col items-center justify-center rounded-2xl bg-b50 p-3 text-center dark:bg-n50">
                      <View className="">
                        <TablerSunHigh
                          size="28px"
                          color={colorScheme === "dark" ? "white" : "#090909"}
                        />
                      </View>
                      <Text className="pt-1 font-semibold dark:text-white">
                        Noon
                      </Text>
                      <Text className="text-xs text-n400 dark:text-n500">
                        (12.00 pm - 4.00 pm)
                      </Text>
                    </View>
                  </View>
                  <View className=" w-1/2 relative flex flex-col items-center justify-center rounded-2xl border border-p1 bg-b50 p-3 text-center dark:bg-n50">
                    <View className="absolute -right-2 -top-2 flex items-center justify-center rounded-full bg-p1 p-1.5 text-white">
                      <MdiCheck size="16px" />
                    </View>
                    <View className="">
                      <PhSunHorizon
                        size="28px"
                        color={colorScheme === "dark" ? "white" : "#090909"}
                      />
                    </View>
                    <Text className="pt-1 font-semibold dark:text-white">
                      Night
                    </Text>
                    <Text className="text-xs text-n400 dark:text-n500">
                      (8.00 pm - 12.00 pm)
                    </Text>
                  </View>
                </View>
              </View>
              <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                <View className=" pb-5">
                  <Text className="text-xl font-semibold dark:text-white">
                    Seat Class
                  </Text>
                </View>
                <View className=" flex flex-col gap-2">
                  {filterSeatClass.map((item, idx) => (
                    <View
                      key={`${idx}`}
                      className=" flex-row  items-center justify-between rounded-xl border border-n40 p-3 dark:border-n70"
                    >
                      <Text className="font-semibold dark:text-white">
                        {item}
                      </Text>

                      <PhRadioButton color="#a6a6a6" size="20px" />
                    </View>
                  ))}
                </View>
              </View>
            </View>
            <View className="flex-row  items-center justify-between gap-x-2 rounded-t-2xl bg-white p-6 dark:bg-n0">
              <Pressable
                onPress={() => setFilterModal(false)}
                className=" flex-1  rounded-lg border border-p1 py-3  "
              >
                <Text className="text-center font-semibold dark:text-white">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setFilterModal(false)}
                className=" flex-1 rounded-lg bg-p1 py-3"
              >
                <Text className=" text-center font-semibold text-white">
                  Confirm
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default AllHotels;

const styles = StyleSheet.create({});

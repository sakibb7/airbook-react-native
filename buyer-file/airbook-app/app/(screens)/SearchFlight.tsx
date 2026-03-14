import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";

import { PhDotsThreeVertical } from "@/assets/icons/DotsThreeVertical";
import { router } from "expo-router";
import { EvilIcons } from "@expo/vector-icons";
import planeImg from "@/assets/images/plane-white-illus.png";
import { PhCalendar } from "@/assets/icons/Calendar";
import {
  airlinesData,
  dates,
  filterAmenities,
  filterPreferences,
  filterReschedule,
  filterSeatClass,
  flightsData,
  socialMediaLinks,
  sortItems,
} from "@/constants/data";
import planePrimaryIllus from "@/assets/images/plane-primary-illus.png";
import { PhArrowsDownUp } from "@/assets/icons/ArrowsDownUp";
import { PhFunnel } from "@/assets/icons/Funnel";
import { PhShareNetwork } from "@/assets/icons/ShareNetwork";
import { PhBookmarkSimple } from "@/assets/icons/BookmarkSimple";
import { PhBell } from "@/assets/icons/BellIcon";
import RangeSlider from "@/components/ui/RangeSlider";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useColorScheme } from "nativewind";
import { PhX } from "@/assets/icons/XIcon";
import FlightCard from "@/components/cards/FlightCard";
import { SolarCloudSun2Linear } from "@/assets/icons/Morning";
import { TablerSunHigh } from "@/assets/icons/Sun";
import { PhSunHorizon } from "@/assets/icons/SunHorizon";
import { MdiCheck } from "@/assets/icons/Check";
import CustomSwitch from "@/components/ui/CustomSwitch";
import { PhRadioButton } from "@/assets/icons/RadioButton";

const SearchFlight = () => {
  const { width } = Dimensions.get("window");
  const MIN_DEFAULT = 50;
  const MAX_DEFAULT = 500;
  const [minValue, setMinValue] = useState(MIN_DEFAULT);
  const [maxValue, setMaxValue] = useState(MAX_DEFAULT);

  const [moreButton, setMoreButton] = useState(false);
  const [shareModal, setShareModal] = useState(false);
  const [priceAlertModal, setPriceAlertModal] = useState(false);
  const [sortModal, setSortModal] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const { colorScheme } = useColorScheme();
  const [sortBy, setSortBy] = useState(0);
  return (
    <View className=" min-h-full bg-b50 dark:bg-n50 ">
      <View className="bg-p1 top-0 left-0 right-0 absolute h-[500px]"></View>
      <ScrollView className="">
        <View className="pb-28   " style={{ zIndex: 3 }}>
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
                  Search Flight
                </Text>
              </View>
            </View>

            <View>
              <Pressable
                onPress={() => setMoreButton((prev) => !prev)}
                className="flex items-center  justify-center rounded-full border border-white p-2 text-white"
              >
                <PhDotsThreeVertical color="white" size="16" type="bold" />
              </Pressable>
              <View
                className={` w-40 z-40  rounded-xl bg-white p-5 duration-500 dark:bg-n0 ${
                  moreButton ? "absolute right-0 top-10" : "hidden"
                }`}
              >
                <Pressable
                  onPress={() => {
                    setShareModal(true);
                    setMoreButton(false);
                  }}
                  className=" flex-row  items-center justify-start gap-3 border-b border-dashed border-n100 pb-3 dark:border-n70"
                >
                  <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                    <PhShareNetwork
                      color={colorScheme === "dark" ? "white" : ""}
                      size="16px"
                    />
                  </View>
                  <Text className="text-sm dark:text-white">Share</Text>
                </Pressable>
                <View className="flex-row items-center justify-start gap-3 border-b border-dashed border-n100 pb-3 pt-3 dark:border-n70">
                  <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                    <PhBookmarkSimple
                      color={colorScheme === "dark" ? "white" : ""}
                      size="16px"
                    />
                  </View>
                  <Text className="text-sm dark:text-white">Save</Text>
                </View>
                <Pressable
                  onPress={() => {
                    setPriceAlertModal(true);
                    setMoreButton(false);
                  }}
                  className=" flex-row  items-center justify-start gap-3 pt-3"
                >
                  <View className="flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                    <PhBell
                      color={colorScheme === "dark" ? "white" : ""}
                      size="16px"
                    />
                  </View>
                  <Text className="text-sm dark:text-white">Price Alerts</Text>
                </Pressable>
              </View>
            </View>
          </View>
          <View className="flex-row items-center justify-between pt-10  px-6">
            <View className="">
              <Text className="text-3xl font-bold text-white">LDN</Text>
              <Text className="pt-2 text-sm text-white">London</Text>
            </View>
            <View className=" flex flex-col justify-center items-center">
              <Image source={planeImg} />
              <View className="-mt-1 flex-row items-center justify-center  gap-x-2">
                <Text className="text-xs text-white">1 Seat</Text>
                <Text className="w-1 h-1 rounded-full bg-white"></Text>
                <Text className="text-xs text-white">Economy</Text>
              </View>
            </View>
            <View className="text-end">
              <Text className="text-3xl font-bold text-white">JFK</Text>
              <Text className="pt-2 text-sm text-white">London</Text>
            </View>
          </View>
          <View className="flex-row items-center justify-start gap-x-2 pt-5  pl-6">
            <View className="flex h-[62px] w-12 shrink-0 items-center justify-center rounded-lg border-x border-b-2 border-t border-white bg-b200">
              <PhCalendar color="white" size="20px" />
            </View>

            <View className="h-8 w-px border-r border-dashed border-white"></View>
            <View className="flex-row items-center justify-start pr-16 ">
              <FlatList
                horizontal
                contentContainerStyle={{ gap: 8 }}
                showsHorizontalScrollIndicator={false}
                data={dates}
                keyExtractor={(_, index) => "key" + index}
                renderItem={({ item, index }) => (
                  <View className="flex h-[62px] w-12 shrink-0 flex-col items-center justify-center rounded-lg border-x border-b-2 border-t border-white bg-b200 text-center ">
                    <Text className="text-sm font-bold text-white">
                      {item.date}
                    </Text>
                    <Text className="text-white">{item.day}</Text>
                  </View>
                )}
              />
            </View>
          </View>
        </View>

        <View
          className="bg-b50 -mt-10  dark:bg-n50 rounded-t-3xl pb-12"
          style={{ zIndex: 2 }}
        >
          <View className="flex flex-col px-6 pt-5 -mt-20 ">
            {flightsData.map((flight, idx) => (
              <FlightCard {...flight} key={`${idx}`} />
            ))}
          </View>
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

      <Modal visible={shareModal} transparent={true}>
        <View
          className="h-full justify-end items-center"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="rounded-t-2xl bg-white p-7 dark:bg-n50 w-full  ">
            <Pressable
              onPress={() => setShareModal(false)}
              className="absolute right-4 top-4 flex items-center justify-center rounded-full border border-n0 p-1 dark:border-white dark:text-white w-8 h-8 z-10"
            >
              <PhX color={colorScheme === "dark" ? "white" : ""} size="16px" />
            </Pressable>
            <View className="flex flex-wrap items-center justify-center border-b border-dashed border-n100 pb-4 dark:border-n70">
              <Text className="w-full text-center text-2xl font-bold dark:text-white">
                Share
              </Text>
            </View>
            <View className="pt-2 flex-row justify-around items-center flex-wrap">
              {socialMediaLinks.map(({ id, name, icon, link }) => (
                <View
                  style={{ width: (width - 56) / 4 }}
                  key={id}
                  className="flex flex-col items-center justify-center pt-4"
                >
                  <Image source={icon} />
                  <Text className="pt-2 text-sm font-semibold dark:text-white">
                    {name}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={priceAlertModal} transparent={true}>
        <View
          className="h-full justify-end items-center"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <ScrollView className="relative w-full overflow-y-auto bg-b50 dark:bg-n50 dark:text-white">
            <View className="px-6 py-8">
              <View className="flex items-center justify-center border-b border-dashed border-n100 pb-4 dark:border-n70">
                <Text className="w-full text-center text-3xl font-bold dark:text-white">
                  Create Price Alerts
                </Text>
              </View>

              <View className="flex-row items-center justify-start gap-2 pt-4">
                <View className="flex items-center justify-center rounded-full bg-white p-2 dark:bg-n0">
                  <PhBell color="#613bff" size="16px" />
                </View>
                <Text className="text-xs text-n400 dark:text-n500 w-[85%]">
                  Unlock great deals! Be the first to know when your preferred
                  flights go on sale.
                </Text>
              </View>
              <View className="flex flex-col gap-2 pt-7">
                <View className="flex-row items-center justify-between rounded-3xl bg-white p-5 dark:bg-n0">
                  <View className="">
                    <Text className="pt-2 text-sm text-n400 dark:text-n500">
                      LDN
                    </Text>
                    <Text className="text-3xl font-bold  dark:text-white">
                      9.00
                    </Text>
                    <Text className="pt-2 text-sm text-n400 dark:text-n500">
                      London
                    </Text>
                  </View>
                  <View className="">
                    <Image source={planePrimaryIllus} />
                    <View className="text-center  ">
                      <Text className="text-xs text-n400 dark:text-n500 pt-1">
                        Nov 27, 2024 - Jan 10, 2025
                      </Text>
                      <View className="mt-1 flex-row items-center justify-center  gap-x-2">
                        <Text className="text-xs text-white">1 Seat</Text>
                        <Text className="w-1 h-1 rounded-full bg-white"></Text>
                        <Text className="text-xs text-white">Economy</Text>
                      </View>
                    </View>
                  </View>
                  <View className=" items-end">
                    <Text className="pt-2 text-sm text-n400 dark:text-n500">
                      JTR
                    </Text>
                    <Text className="text-3xl font-bold dark:text-white">
                      12:00
                    </Text>
                    <Text className="pt-2 text-sm text-n400 dark:text-n500 ">
                      Santorini
                    </Text>
                  </View>
                </View>
                <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                  <View className="flex-row items-center justify-between pb-5">
                    <Text className="text-xl font-semibold dark:text-white">
                      Price Target
                    </Text>
                    <Text className="text-sm dark:text-white">
                      ${minValue} - ${maxValue}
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
                  <View className=" flex-row items-center justify-between">
                    <Text className="text-xl font-semibold dark:text-white">
                      Direct Flight
                    </Text>
                    <CustomSwitch />
                  </View>
                </View>
                <View className="rounded-3xl bg-white p-5 dark:bg-n0">
                  <View className=" pb-5">
                    <Text className="text-xl font-semibold dark:text-white">
                      Arrival Time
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
              </View>
            </View>

            <View className="flex-row  items-center justify-between gap-x-2 rounded-t-2xl bg-white p-6 dark:bg-n0">
              <Pressable
                onPress={() => setPriceAlertModal(false)}
                className=" flex-1  rounded-lg border border-p1 py-3  "
              >
                <Text className="text-center font-semibold dark:text-white">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setPriceAlertModal(false)}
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
          className="h-full justify-end items-center pt-[40%]"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <ScrollView className="relative w-full overflow-y-auto bg-b50 dark:bg-n50 rounded-t-3xl">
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

export default SearchFlight;

const styles = StyleSheet.create({});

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
import topBgBackground2 from "@/assets/images/top-bg-shape2.png";
import userImg from "@/assets/images/user.png";
import { PhBell } from "@/assets/icons/BellIcon";
import { carData, homeTabData, hotelData } from "@/constants/data";
import letsGo from "@/assets/images/lets-go.png";
import FormField from "@/components/inputFields/FormField";
import { PhArrowRightLight } from "@/assets/icons/ArrowRight";
import { PhStarFill } from "@/assets/icons/StarIcon";
import { PhHeartStraight } from "@/assets/icons/HeartIcon";
import { useColorScheme } from "nativewind";
import { router } from "expo-router";
import RotateCheckCircle from "@/components/ui/RotateCheckCircle";
import { PhRadioButton } from "@/assets/icons/RadioButton";
import TdesignChevronDown from "@/assets/icons/TdesignChevronDown";

const seatClasses = ["Economy", "Business", "First Class"];

const Home = () => {
  const { colorScheme } = useColorScheme();
  const [activeTab, setActiveTab] = useState(1);
  const [acitveFlightTab, setActiveFlightTab] = useState(0);
  const [seatClassModal, setSeatClassModal] = useState(false);
  const [selectedSeatClass, setSelectedSeatClass] = useState<
    number | undefined
  >(undefined);
  const [passengerModal, setPassengerModal] = useState(false);
  const [passengerCount, setPassengerCount] = useState(1);
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-16 pt-14 px-6">
          <View className=" absolute top-0 left-0 right-0   ">
            <Image source={topBgBackground2} className="w-full h-[209px]  " />
          </View>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center justify-start gap-x-5">
              <Image source={userImg} className="w-14 h-14 rounded-full" />
              <View className="">
                <Text className="text-2xl font-semibold text-white">
                  Jhon Smith
                </Text>
                <Text className="text-white">example@gmail.com</Text>
              </View>
            </View>
            <Pressable
              onPress={() => router.push("/Notifications" as any)}
              className="flex items-center justify-center rounded-full border border-white p-2 text-white"
            >
              <PhBell color="white" size="16" />
            </Pressable>
          </View>
          <View className=" flex-row items-center justify-between gap-x-2 pt-10">
            {homeTabData.map(({ id, img, name, desc }) => (
              <Pressable
                onPress={() => setActiveTab(id)}
                key={id}
                className="relative flex-1 cursor-pointer rounded-3xl bg-white p-1 dark:bg-n0"
              >
                <View className="absolute bottom-0 left-0 right-0 flex items-center justify-center">
                  <View
                    className={`h-0.5 w-16 rounded-t-full ${
                      activeTab === id ? "bg-p1" : "bg-b50 dark:bg-n50"
                    } `}
                  ></View>
                </View>
                <View className="  flex  items-center justify-center rounded-3xl bg-b50 py-2 dark:bg-n50">
                  <Image source={img} alt="" />
                </View>
                <View className="p-3">
                  <Text className=" text-sm font-semibold dark:text-white">
                    {name}
                  </Text>
                  <Text className="text-xs text-n400 dark:text-n500">
                    {desc}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {activeTab === 1 && (
            <View>
              <Pressable
                onPress={() => router.push("/SpecialOffers" as any)}
                className="mt-7 w-full max-w-sm rounded-3xl bg-b200 pl-5 overflow-hidden"
              >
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
                    <Image source={letsGo} />
                  </View>
                </View>
              </Pressable>
              <View className=" mt-7 rounded-3xl bg-white p-5 dark:bg-n0">
                <View className=" flex-row items-center justify-between gap-2 border-b border-dashed border-n100 pb-4 text-sm font-semibold dark:border-n70">
                  {["OneW Way", "Round Trip", "Multi City"].map(
                    (item, index) => (
                      <Text
                        key={`${index}`}
                        onPress={() => setActiveFlightTab(index)}
                        className={`flex-1 rounded-full border  py-2 text-center  ${
                          acitveFlightTab === index
                            ? "border-p1 bg-p1 text-white"
                            : "border-b75 bg-b50 text-p1 dark:text-white dark:bg-n50 dark:border-n70"
                        }`}
                      >
                        {item}
                      </Text>
                    )
                  )}
                </View>
                <View className="pt-4">
                  <View className="">
                    <View className="flex flex-col">
                      <View className="w-full">
                        <Text className="text-base font-medium pb-2 dark:text-white">
                          From
                        </Text>
                        <Pressable
                          onPress={() => router.push("/SelectOrigin" as any)}
                          className="block w-full rounded-xl border-x border-b-2 border-t border-n50 bg-white p-3.5 text-n50 dark:border-n400 dark:bg-n0 dark:text-white"
                        >
                          <Text className="text-sm text-n400">Origin</Text>
                        </Pressable>
                      </View>
                      <View className="w-full pt-1">
                        <Text className="text-base font-medium pb-2 dark:text-white">
                          To
                        </Text>
                        <Pressable
                          onPress={() =>
                            router.push("/SelectDestination" as any)
                          }
                          className="block w-full rounded-xl border-x border-b-2 border-t border-n50 bg-white p-3.5 text-n50 dark:border-n400 dark:bg-n0 dark:text-white"
                        >
                          <Text className="text-sm text-n400">Destination</Text>
                        </Pressable>
                      </View>
                      <View className="w-full">
                        <FormField
                          isTitle={true}
                          placeholder="Date"
                          title="Date"
                        />
                      </View>
                      <View className="flex-row pt-1 items-center justify-between gap-x-2 pb-4">
                        <View className="flex-1">
                          <Text className="text-base font-medium pb-2 dark:text-white">
                            Passengers
                          </Text>
                          <Pressable
                            onPress={() => setPassengerModal(true)}
                            className=" flex-row justify-between items-center rounded-xl border-x border-b-2 border-t border-n50 bg-white p-3.5 text-n50 dark:border-n400 dark:bg-n0 dark:text-white"
                          >
                            <Text className="text-sm text-n400">3 Guests</Text>

                            <TdesignChevronDown
                              color={
                                colorScheme === "dark" ? "#fff" : "#505050"
                              }
                            />
                          </Pressable>
                        </View>
                        <View className="flex-1">
                          <Text className="text-base font-medium pb-2 dark:text-white">
                            Class
                          </Text>
                          <Pressable
                            onPress={() => setSeatClassModal(true)}
                            className=" flex-row justify-between items-center rounded-xl border-x border-b-2 border-t border-n50 bg-white p-3.5 text-n50 dark:border-n400 dark:bg-n0 dark:text-white"
                          >
                            <Text className="text-sm text-n400">
                              {selectedSeatClass === undefined
                                ? "Class"
                                : seatClasses[selectedSeatClass]}
                            </Text>

                            <TdesignChevronDown
                              color={
                                colorScheme === "dark" ? "#fff" : "#505050"
                              }
                            />
                          </Pressable>
                        </View>
                      </View>
                      <Pressable
                        onPress={() => router.push("/SearchFlight" as any)}
                        className="flex-row items-center justify-between rounded-xl bg-p1 p-3 "
                      >
                        <Text className="text-white">Search Flight</Text>
                        <PhArrowRightLight color="#fff" size="20px" />
                      </Pressable>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          )}
          {activeTab === 2 && (
            <View className="flex flex-col pt-6">
              <View className="flex-row items-center justify-between pb-2">
                <Text className="text-lg font-semibold">Popular Hotels</Text>
                <Text
                  onPress={() => router.push("/AllHotels" as any)}
                  className="text-sm font-semibold text-p1"
                >
                  View All
                </Text>
              </View>
              <View className="flex flex-col gap-y-2">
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
            </View>
          )}

          {activeTab === 3 && (
            <View className="flex flex-col pt-6">
              <View className="flex-row items-center justify-between pb-2">
                <Text className="text-lg font-semibold">Popular Cars</Text>
                <Text
                  onPress={() => router.push("/AllCars" as any)}
                  className="text-sm font-semibold text-p1"
                >
                  View All
                </Text>
              </View>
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
                      onPress={() => router.push("/CarDetails" as any)}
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
                          <Text className="text-xs font-normal text-n400 dark:text-?n500">
                            /day
                          </Text>
                        </View>
                      </View>
                      <View className="flex-row items-end justify-between">
                        <View className="gap-1 pt-1 text-sm ">
                          <Text className="text-n400 dark:text-n500">
                            {type}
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
            </View>
          )}
        </View>
      </ScrollView>

      <Modal visible={passengerModal} transparent={true}>
        <View
          className="h-full justify-center items-center px-6"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="rounded-2xl bg-b50 p-7 dark:bg-n50 w-full  ">
            <Text className=" text-3xl font-bold dark:text-white text-center">
              Number of Passenger
            </Text>

            <Text className=" text-[13px] pb-8 text-n400 dark:text-n500 text-center">
              Select your preferred seat class for this booking.
            </Text>

            <View className=" flex flex-col gap-y-2 rounded-3xl bg-white px-5 pb-5 pt-1 dark:bg-n0">
              <View className="">
                <FormField isTitle={true} placeholder="1" title="Adult" />
              </View>
              <View className="">
                <FormField isTitle={true} placeholder="0" title="Child" />
              </View>
              <View className="">
                <FormField isTitle={true} placeholder="1" title="Infant" />
              </View>
            </View>

            <View className=" pt-6 flex-row justify-between items-center gap-x-2">
              <Pressable
                className="flex-1"
                onPress={() => {
                  setPassengerModal(false);
                }}
              >
                <Text className="border border-p1 py-3 text-center font-semibold dark:bg-n75 dark:text-white rounded-lg">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                className="flex-1"
                onPress={() => {
                  setPassengerModal(false);
                }}
              >
                <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
                  Confirm
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={seatClassModal} transparent={true}>
        <View
          className="h-full justify-center items-center px-6"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="rounded-2xl bg-b50 p-7 dark:bg-n50 w-full  ">
            <Text className="pt-8 text-3xl font-bold dark:text-white text-center">
              Seat Class
            </Text>

            <Text className="pt-5 text-[13px] pb-8 text-n400 dark:text-n500 text-center">
              Choose your preferred seat class for the journey.
            </Text>

            <View className=" flex flex-col gap-y-4 rounded-3xl bg-white px-5 pb-5 pt-1 dark:bg-n0">
              {seatClasses.map((item, idx) => (
                <Pressable
                  onPress={() => setSelectedSeatClass(idx)}
                  key={`${idx}`}
                  className={`flex-row items-center justify-between border-b border-dashed border-n100  dark:border-n70 ${
                    seatClasses.length - 1 === idx ? "border-0" : "pb-4"
                  }`}
                >
                  <Text className="font-semibold dark:text-white">{item}</Text>

                  <PhRadioButton
                    color={selectedSeatClass === idx ? "#613bff" : "#A6A6A6"}
                    size="20px"
                    type={selectedSeatClass === idx ? "fill" : "default"}
                  />
                </Pressable>
              ))}
            </View>

            <View className=" pt-6 flex-row justify-between items-center gap-x-2">
              <Pressable
                className="flex-1"
                onPress={() => {
                  setSeatClassModal(false);
                }}
              >
                <Text className="border border-p1 py-3 text-center font-semibold dark:bg-n75 dark:text-white rounded-lg">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                className="flex-1"
                onPress={() => {
                  setSeatClassModal(false);
                }}
              >
                <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
                  Confirm
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});

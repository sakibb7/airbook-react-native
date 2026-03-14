import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import SolarPenNewSquareOutline from "@/assets/icons/SolarPenNewSquareOutline";
import topBgBackground2 from "@/assets/images/top-bg-shape2.png";
import userImg from "@/assets/images/user.png";
import { PhCaretRight } from "@/assets/icons/CaretRight";
import { PhUsersThree } from "@/assets/icons/UsersThree";
import { PhTag } from "@/assets/icons/Tag";
import { PhCoins } from "@/assets/icons/Coins";
import { PhWalletLight } from "@/assets/icons/WalletIcon";
import { PhMapPin } from "@/assets/icons/MapPin";
import { PhArrowsDownUp } from "@/assets/icons/ArrowsDownUp";
import { router } from "expo-router";
import { PhUserLight } from "@/assets/icons/UserIcon";
import { PhBell } from "@/assets/icons/BellIcon";
import { PhShieldCheck } from "@/assets/icons/ShieldCheck";
import { PhTranslate } from "@/assets/icons/Translate";
import { PhEye } from "@/assets/icons/eye";
import { useColorScheme } from "nativewind";
import { PhHeadset } from "@/assets/icons/Headset";
import { PhInfo } from "@/assets/icons/Info";
import { PhSignOut } from "@/assets/icons/SignOut";
import logoutModalBg from "@/assets/images/logout-modal-bg-white.png";
import logoutModalBgDark from "@/assets/images/logout-modal-bg-dark.png";

const Account = () => {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const [logoutModal, setLogoutModal] = useState(false);
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute top-0 left-0 right-0   ">
            <Image source={topBgBackground2} className="w-full h-[209px]  " />
          </View>
          <PageTitle pageName="Account" hideBackBautton={true} />
        </View>
        <View className="flex items-center justify-center -mt-24 flex-col gap-y-2 pt-4">
          <View className="relative">
            <Image
              source={userImg}
              alt=""
              className="w-[140px] h-[140px] rounded-full object-cover"
            />

            <View className="absolute -right-2 bottom-5 flex h-8 w-8 items-center justify-center rounded-full bg-white">
              <View className="flex w-7 h-7 items-center justify-center rounded-full bg-p1">
                <SolarPenNewSquareOutline />
              </View>
            </View>
          </View>
          <View className="text-center">
            <Text className="text-2xl font-semibold dark:text-white">
              Jhon Smith
            </Text>
            <Text className="font-semibold text-n400 dark:text-n500">
              example@gmail.com
            </Text>
          </View>
        </View>
        <View className="flex flex-col gap-y-2 pt-7 px-6">
          <Pressable
            onPress={() => router.push("/PassengerList" as any)}
            className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
          >
            <View className="flex-row items-center justify-start gap-2">
              <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhUsersThree color="#613bff" size="16px" />
              </View>
              <Text className="font-semibold dark:text-white">
                Passengers List
              </Text>
            </View>
            <PhCaretRight size="20px" color="#a6a6a6" />
          </Pressable>

          <Pressable
            onPress={() => router.push("/DiscountVouchers" as any)}
            className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
          >
            <View className="flex-row items-center justify-start gap-2">
              <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhTag color="#613bff" size="16px" />
              </View>
              <Text className="font-semibold dark:text-white">
                Discounts / Vouchers
              </Text>
            </View>
            <PhCaretRight size="20px" color="#a6a6a6" />
          </Pressable>
          <Pressable
            onPress={() => router.push("/AirbookPoints" as any)}
            className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
          >
            <View className="flex-row items-center justify-start gap-2">
              <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhCoins color="#613bff" size="16px" />
              </View>
              <Text className="font-semibold dark:text-white">
                AirBook Points
              </Text>
            </View>
            <PhCaretRight size="20px" color="#a6a6a6" />
          </Pressable>
          <Pressable
            onPress={() => router.push("/PaymentMethod" as any)}
            className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
          >
            <View className="flex-row items-center justify-start gap-2">
              <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhWalletLight color="#613bff" size="16px" type="light" />
              </View>
              <Text className="font-semibold dark:text-white">
                Payment Methods
              </Text>
            </View>
            <PhCaretRight size="20px" color="#a6a6a6" />
          </Pressable>
          <Pressable
            onPress={() => router.push("/SavedAddress" as any)}
            className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
          >
            <View className="flex-row items-center justify-start gap-2">
              <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhMapPin color="#613bff" size="16px" />
              </View>
              <Text className="font-semibold dark:text-white">
                Saved Address
              </Text>
            </View>
            <PhCaretRight size="20px" color="#a6a6a6" />
          </Pressable>
          <Pressable
            onPress={() => router.push("/LinkedAccounts" as any)}
            className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
          >
            <View className="flex-row items-center justify-start gap-2">
              <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                <PhArrowsDownUp color="#613bff" size="16px" />
              </View>
              <Text className="font-semibold dark:text-white">
                Linked Accounts
              </Text>
            </View>
            <PhCaretRight size="20px" color="#a6a6a6" />
          </Pressable>
        </View>
        <View className="pt-7 px-6">
          <Text className="text-xl font-semibold pb-2">General</Text>
          <View className="flex flex-col gap-y-2 ">
            <Pressable
              onPress={() => router.push("/YourProfile" as any)}
              className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
            >
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhUserLight type="light" color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold dark:text-white">
                  Personal Info
                </Text>
              </View>
              <PhCaretRight size="20px" color="#a6a6a6" />
            </Pressable>
            <Pressable
              onPress={() => router.push("/NotificationSettings" as any)}
              className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
            >
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhBell color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold dark:text-white">
                  Notification
                </Text>
              </View>
              <PhCaretRight size="20px" color="#a6a6a6" />
            </Pressable>
            <Pressable
              onPress={() => router.push("/SecuritySettings" as any)}
              className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
            >
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhShieldCheck color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold dark:text-white">Security</Text>
              </View>
              <PhCaretRight size="20px" color="#a6a6a6" />
            </Pressable>
            <Pressable
              onPress={() => router.push("/LanguageSettings" as any)}
              className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
            >
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhTranslate color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold dark:text-white">Language</Text>
              </View>
              <PhCaretRight size="20px" color="#a6a6a6" />
            </Pressable>
            <View className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0">
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhEye color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold dark:text-white">Dark Mode</Text>
              </View>
              <Pressable>
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={toggleColorScheme}
                  className="relative w-12"
                >
                  <Text
                    className={`h-6 w-[46px] ${
                      colorScheme === "dark" ? "bg-p1" : "bg-b50"
                    } rounded-full`}
                  ></Text>
                  <Text
                    className={`absolute top-0.5  h-5 w-5 rounded-full bg-white duration-700 z-10 ${
                      colorScheme === "dark" ? "left-6" : " left-0.5"
                    }`}
                  ></Text>
                </TouchableOpacity>
              </Pressable>
            </View>
          </View>
        </View>
        <View className="pt-7 px-6 pb-16">
          <Text className="text-xl font-semibold pb-2">About</Text>
          <View className="flex flex-col gap-y-2 ">
            <Pressable
              onPress={() => router.push("/HelpCenter" as any)}
              className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
            >
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhHeadset color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold dark:text-white">
                  Help Centre
                </Text>
              </View>
              <PhCaretRight size="20px" color="#a6a6a6" />
            </Pressable>
            <Pressable
              onPress={() => router.push("/AboutAirbook" as any)}
              className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
            >
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhInfo color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold dark:text-white">
                  About Airbook
                </Text>
              </View>
              <PhCaretRight size="20px" color="#a6a6a6" />
            </Pressable>
            <Pressable
              onPress={() => setLogoutModal(true)}
              className="flex-row items-center justify-between rounded-full bg-white p-3 dark:bg-n0"
            >
              <View className="flex-row items-center justify-start gap-2">
                <View className=" flex items-center justify-center rounded-full bg-b50 p-2 text-p1 dark:bg-n50">
                  <PhSignOut color="#613bff" size="16px" />
                </View>
                <Text className="font-semibold text-p1">Logout</Text>
              </View>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <Modal visible={logoutModal} transparent={true}>
        <View
          className="h-full justify-end items-center"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="absolute bottom-0 left-0 right-0 ">
            <Image source={logoutModalBg} className="w-full dark:hidden" />
            <Image
              source={logoutModalBgDark}
              className="w-full hidden dark:flex"
            />
          </View>
          <View className="relative w-full overflow-y-auto rounded-t-3xl">
            <View className="px-6 pt-8">
              <View className="flex flex-col items-center justify-center gap-y-3 pb-4">
                <Text className=" text-center text-3xl font-bold dark:text-white">
                  Logout
                </Text>
                <Text className="text-center0 text-n400 dark:text-n500">
                  Are you sure you want to log out?
                </Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between gap-2 rounded-t-2xl p-6">
              <Pressable
                onPress={() => setLogoutModal(false)}
                className="flex-1"
              >
                <Text className=" rounded-lg border border-p1 py-3 text-center font-semibold dark:text-white ">
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={() => router.push("/SignIn" as any)}
                className="flex-1"
              >
                <Text className=" rounded-lg bg-p1 py-3 text-center  font-semibold text-white">
                  Yes, Logout
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Account;

const styles = StyleSheet.create({});

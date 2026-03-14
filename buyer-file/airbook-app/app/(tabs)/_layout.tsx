import { Tabs } from "expo-router";
import React from "react";

import { Colors } from "@/constants/Colors";
import { Image, Text, View } from "react-native";
import { PhHouseLight } from "@/assets/icons/HouseIcon";
import menuBg from "@/assets/images/menu-bg.png";
import { PhBookmarkSimpleLight } from "@/assets/icons/BookmarkIcon";
import { PhTicketLight } from "@/assets/icons/TicketIcon";
import { PhWalletLight } from "@/assets/icons/WalletIcon";
import { PhUserLight } from "@/assets/icons/UserIcon";
import { useColorScheme } from "nativewind";

const TabIcon = ({
  focused,
  iconName,
}: {
  focused: boolean;
  iconName: string;
}) => {
  return (
    <View className="flex items-center justify-center gap-2">
      {iconName === "Home" && (
        <View className="">
          {focused && (
            <Image source={menuBg} className="absolute -left-20 -top-12" />
          )}
          <View
            className={`${
              focused ? "h-[52px] w-[52px] bg-white rounded-full -mt-9" : ""
            } flex-row justify-center items-center`}
          >
            <PhHouseLight
              color={focused ? "#613BFF" : "white"}
              size="32px"
              type={focused ? "fill" : "light"}
            />
          </View>
          {focused && (
            <View className="pb-6">
              <Text className="text-center text-white font-medium">
                {iconName}
              </Text>
              <View className="flex-row justify-center items-center pt-1">
                <Text className="h-1 w-1 rounded-full bg-white"></Text>
              </View>
            </View>
          )}
        </View>
      )}
      {iconName === "Saved" && (
        <View className="">
          {focused && (
            <Image source={menuBg} className="absolute -left-20 -top-12" />
          )}
          <View
            className={`${
              focused ? "h-[52px] w-[52px] bg-white rounded-full -mt-9" : ""
            } flex-row justify-center items-center`}
          >
            <PhBookmarkSimpleLight
              color={focused ? "#613BFF" : "white"}
              size="32px"
              type={focused ? "fill" : "light"}
            />
          </View>
          {focused && (
            <View className="pb-6">
              <Text className="text-center text-white font-medium">
                {iconName}
              </Text>
              <View className="flex-row justify-center items-center pt-1">
                <Text className="h-1 w-1 rounded-full bg-white"></Text>
              </View>
            </View>
          )}
        </View>
      )}
      {iconName === "Bookings" && (
        <View className="">
          {focused && (
            <Image source={menuBg} className="absolute -left-20 -top-12" />
          )}
          <View
            className={`${
              focused ? "h-[52px] w-[52px] bg-white rounded-full -mt-9" : ""
            } flex-row justify-center items-center`}
          >
            <PhTicketLight
              color={focused ? "#613BFF" : "white"}
              size="32px"
              type={focused ? "fill" : "light"}
            />
          </View>
          {focused && (
            <View className="pb-6">
              <Text className="text-center text-white font-medium">
                {iconName}
              </Text>
              <View className="flex-row justify-center items-center pt-1">
                <Text className="h-1 w-1 rounded-full bg-white"></Text>
              </View>
            </View>
          )}
        </View>
      )}
      {iconName === "Wallet" && (
        <View className="">
          {focused && (
            <Image source={menuBg} className="absolute -left-20 -top-12" />
          )}
          <View
            className={`${
              focused ? "h-[52px] w-[52px] bg-white rounded-full -mt-9" : ""
            } flex-row justify-center items-center`}
          >
            <PhWalletLight
              color={focused ? "#613BFF" : "white"}
              size="32px"
              type={focused ? "fill" : "light"}
            />
          </View>
          {focused && (
            <View className="pb-6">
              <Text className="text-center text-white font-medium">
                {iconName}
              </Text>
              <View className="flex-row justify-center items-center pt-1">
                <Text className="h-1 w-1 rounded-full bg-white"></Text>
              </View>
            </View>
          )}
        </View>
      )}
      {iconName === "Account" && (
        <View className="">
          {focused && (
            <Image source={menuBg} className="absolute -left-20 -top-12" />
          )}
          <View
            className={`${
              focused ? "h-[52px] w-[52px] bg-white rounded-full -mt-9" : ""
            } flex-row justify-center items-center`}
          >
            <PhUserLight
              color={focused ? "#613BFF" : "white"}
              size="32px"
              type={focused ? "fill" : "light"}
            />
          </View>
          {focused && (
            <View className="pb-6">
              <Text className="text-center text-white font-medium">
                {iconName}
              </Text>
              <View className="flex-row justify-center items-center pt-1">
                <Text className="h-1 w-1 rounded-full bg-white"></Text>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default function TabLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <View className={`flex-1  ${colorScheme === "dark" ? "bg-n50" : "bg-b50"}`}>
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: "#613BFF",
            height: 80,
            borderTopWidth: 0,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          },
        }}
      >
        <Tabs.Screen
          name="Home"
          options={{
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} iconName="Home" />
            ),
          }}
        />
        <Tabs.Screen
          name="Saved"
          options={{
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} iconName="Saved" />
            ),
          }}
        />
        <Tabs.Screen
          name="Bookings"
          options={{
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} iconName="Bookings" />
            ),
          }}
        />
        <Tabs.Screen
          name="Wallet"
          options={{
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} iconName="Wallet" />
            ),
          }}
        />
        <Tabs.Screen
          name="Account"
          options={{
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} iconName="Account" />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

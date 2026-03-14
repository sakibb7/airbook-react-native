import { Image, Pressable, StyleSheet, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import { PhPlus } from "@/assets/icons/Plus";
import { router } from "expo-router";
import topBgBackground2 from "@/assets/images/top-bg-shape.png";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import BottomLink from "@/components/Buttons/BottomLink";
import { SafeAreaView } from "react-native-safe-area-context";

const AddNewAddress = () => {
  return (
    <View className="bg-b50 h-full dark:bg-n50 dark:text-white">
      <View className="">
        <View className=" absolute -top-24 left-0 right-0 z-30 ">
          <Image source={topBgBackground2} className="w-full h-[250px] " />
        </View>
        <PageTitle pageName="Add New Address" isRightIcon={true}>
          <Pressable onPress={() => router.push("" as any)}>
            <PhPlus color="white" size="16px" />
          </Pressable>
        </PageTitle>
      </View>
      <SafeAreaView>
        <View className="">
          <MapView
            style={{
              width: "100%",
              height: 900,
              marginTop: -100,
            }}
            initialRegion={{
              latitude: 37.78825,
              longitude: -122.4324,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
            provider={PROVIDER_GOOGLE}
          />
        </View>
      </SafeAreaView>
      <BottomLink link="/AddressDetails" linkName="Select Location" />
    </View>
  );
};

export default AddNewAddress;

const styles = StyleSheet.create({});

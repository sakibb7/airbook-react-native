import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { countryData } from "@/constants/data";
import MaterialSymbolsCheckCircleOutlineRounded from "@/assets/icons/MaterialSymbolsCheckCircleOutlineRounded";
import { useColorScheme } from "nativewind";
import PageTitle from "@/components/ui/PageTitle";
import SearchBox from "@/components/ui/SearchBox";
import BottomLink from "@/components/Buttons/BottomLink";

const SelectCountry = () => {
  const { colorScheme } = useColorScheme();
  const [selectCountry, setSelectCountry] = useState<number>();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View>
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full h-[250px]" />
          </View>
          <PageTitle pageName="Select Country" />
        </View>
        <View className=" px-6 pt-3 ">
          <SearchBox />
        </View>
        <View className="pb-32 pt-20 px-6">
          <Text className="text-xl font-semibold dark:text-white">
            Select country of residence
          </Text>

          <View className=" flex flex-col gap-2 pt-4 font-semibold text-n400 dark:text-n500">
            {countryData.map(({ id, img, name }) => (
              <Pressable
                onPress={() => setSelectCountry(id)}
                key={id}
                className={`flex flex-row items-center border border-transparent justify-between rounded-full bg-white p-2 dark:bg-n0 ${
                  selectCountry === id && " border-p1"
                }`}
              >
                <View className="flex-row items-center justify-start gap-3 ">
                  <Image source={img} />
                  <Text className="font-medium dark:text-white">{name}</Text>
                </View>
                <View className="pr-2">
                  <MaterialSymbolsCheckCircleOutlineRounded
                    color={
                      selectCountry === id
                        ? "#613bff"
                        : colorScheme === "dark"
                        ? "#fff"
                        : "#888888"
                    }
                  />
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/ContactNumber" />
    </View>
  );
};

export default SelectCountry;

const styles = StyleSheet.create({});

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import SearchBox from "@/components/ui/SearchBox";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import { countriesByLetter } from "@/constants/countryCodes";
import { router } from "expo-router";

const SearchCountryCode = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 ">
      <ScrollView className="">
        <View>
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full h-[250px]" />
          </View>
          <PageTitle pageName="Select Country Code" />
        </View>
        <View className=" px-6 pt-4 pb-16 ">
          <SearchBox />
        </View>
        <View className="flex flex-col  pb-20 px-6 ">
          {countriesByLetter.map((item, idx) => (
            <View key={item.id} className="pt-5">
              <Text className="text-xl font-semibold dark:text-white">
                {item.firstLetter}
              </Text>
              <Pressable
                onPress={() => router.back()}
                className="flex flex-col pt-4 "
              >
                {item.countries.map((country) => (
                  <View
                    key={country.id}
                    className={`flex-row items-center justify-between  py-3  ${
                      item.countries.length === country.id
                        ? ""
                        : "border-b border-dashed border-n100"
                    } `}
                  >
                    <View className="flex-row items-center justify-start gap-3">
                      <Image source={country.img} />
                      <Text className="font-semibold text-n400 dark:text-n500">
                        {country.name}
                      </Text>
                    </View>
                    <Text className="font-semibold text-n400 dark:text-n500">
                      {country.code} {country.iso}
                    </Text>
                  </View>
                ))}
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default SearchCountryCode;

const styles = StyleSheet.create({});

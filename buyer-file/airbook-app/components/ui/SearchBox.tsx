import { StyleSheet, TextInput, View } from "react-native";
import React from "react";
import { SimpleLineIcons } from "@expo/vector-icons";

const SearchBox = () => {
  return (
    <View className=" flex-row items-center justify-between rounded-xl border-x border-b-2 border-t border-b75 bg-b200 px-4 py-3 w-full">
      <TextInput
        placeholder="Search"
        className=" bg-transparent text-sm text-white flex-1 mr-3"
        placeholderTextColor={"#ffffff"}
      />

      <SimpleLineIcons name="magnifier" size={20} color="white" />
    </View>
  );
};

export default SearchBox;

const styles = StyleSheet.create({});

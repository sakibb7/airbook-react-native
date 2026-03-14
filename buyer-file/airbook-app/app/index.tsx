import { StyleSheet, View } from "react-native";
import React from "react";
import OnBoardingSlider from "./(screens)/OnBoardingSlider";

import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { Lato_400Regular, Lato_700Bold } from "@expo-google-fonts/lato";

const index = () => {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Lato_400Regular,
    Lato_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }
  return <OnBoardingSlider />;
};

export default index;

const styles = StyleSheet.create({});

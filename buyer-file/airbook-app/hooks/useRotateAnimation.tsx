import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const useRotateAnimation = ({ duration }: { duration: number }) => {
  const rotate = useSharedValue(0);

  // Step 2: Define the animated style for rotation
  const rotateAnimationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${rotate.value}deg`,
        },
      ],
    };
  });

  // Step 3: Start the infinite rotation animation
  useEffect(() => {
    rotate.value = withRepeat(
      withTiming(360, {
        duration: duration, // Duration of a full 360-degree rotation
        easing: Easing.linear,
      }),
      -1, // Infinite repetitions
      false // No reverse animation
    );
  }, []);
  return { rotateAnimationStyle };
};

export default useRotateAnimation;

const styles = StyleSheet.create({});

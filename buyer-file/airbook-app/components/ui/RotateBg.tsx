import { StyleSheet, View } from "react-native";
import React, { useEffect } from "react";
import sliderBg from "@/assets/images/slider-bg.png";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const RotateBg = () => {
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
        duration: 30000, // Duration of a full 360-degree rotation
        easing: Easing.linear,
      }),
      -1, // Infinite repetitions
      false // No reverse animation
    );
  }, []);
  return (
    <View className="absolute left-0  right-0 top-6 justify-center items-center">
      <Animated.Image source={sliderBg} style={[rotateAnimationStyle]} />
    </View>
  );
};

export default RotateBg;

const styles = StyleSheet.create({});

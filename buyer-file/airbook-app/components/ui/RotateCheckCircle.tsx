import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { MdiCheck } from "@/assets/icons/Check";
import dashedCircle from "@/assets/images/dashed-circle-bg.png";

const RotateCheckCircle = () => {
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
    <View className=" h-[180px] w-[180px] items-center justify-center rounded-full bg-white  text-p1 dark:bg-n0">
      <View className="flex h-[160px] w-[160px] items-center justify-center rounded-full ">
        <Animated.Image
          source={dashedCircle}
          className=" absolute top-0 left-0 right-0"
          style={[rotateAnimationStyle]}
        />
        <View className="flex-row w-[110px] h-[110px] items-center justify-center rounded-full bg-p1 text-white">
          <MdiCheck size="60px" />
        </View>
      </View>
    </View>
  );
};

export default RotateCheckCircle;

const styles = StyleSheet.create({});

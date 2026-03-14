import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { router } from "expo-router";
import dashedCircle from "@/assets/images/dashed-circle-bg.png";
import { MdiCheck } from "@/assets/icons/Check";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const BookingSuccessfull = () => {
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
    <View className="h-full bg-b50 dark:bg-n50 justify-center items-center">
      <View className="flex-row w-full items-center justify-center -mt-20">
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
      </View>
      <View className="px-6 pt-6">
        <Text className="font-inter text-[36px] font-bold leading-[120%] dark:text-white text-center">
          Booking Successfull
        </Text>
        <Text className="py-5 text-[13px] text-n400 dark:text-n500 text-center">
          Reset your access effortlessly and regain control with our password
          recovery service.
        </Text>
      </View>
      <View className=" absolute bottom-0 left-0 right-0">
        <View className="px-6 pb-6">
          <Text
            onPress={() => router.push("/Home" as any)}
            className="block w-full rounded-xl bg-p1 py-3 text-center font-semibold text-white"
          >
            Go to home
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BookingSuccessfull;

const styles = StyleSheet.create({});

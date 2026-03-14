import { FlatList, TouchableWithoutFeedback, View } from "react-native";
import React from "react";
import Animated, {
  AnimatedRef,
  SharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { ItemProps } from "./OnBoardingSliderItem";
import { router } from "expo-router";
import { SiChevronRightAltFill } from "@/assets/icons/SiChevronRightAltFill";

type Props = {
  dataLength: number;
  flatListIndex: SharedValue<number>;
  flatListRef: AnimatedRef<FlatList<ItemProps>>;
  x: SharedValue<number>;
};

const SliderButton = ({ flatListRef, flatListIndex, dataLength, x }: Props) => {
  const textAnimationStyle = useAnimatedStyle(() => {
    return {
      opacity:
        flatListIndex.value === dataLength - 1 ? withTiming(1) : withTiming(0),
      transform: [
        {
          translateX:
            flatListIndex.value === dataLength - 1
              ? withTiming(0)
              : withTiming(-100),
        },
      ],
    };
  });
  const arrowAnimationStyle = useAnimatedStyle(() => {
    return {
      opacity:
        flatListIndex.value === dataLength - 1 ? withTiming(0) : withTiming(1),
    };
  });

  return (
    <TouchableWithoutFeedback
      className="w-full"
      onPress={() => {
        if (flatListIndex.value < dataLength - 1) {
          flatListRef.current?.scrollToIndex({
            index: flatListIndex.value + 1,
          });
        } else {
          router.push("/SignInPage" as any);
        }
      }}
    >
      <Animated.View className={" "}>
        <Animated.View
          className="flex-row font-semibold bg-p1 h-[64px] w-[64px] rounded-full justify-center items-center"
          style={[arrowAnimationStyle]}
        >
          <View className="pl-1">
            <SiChevronRightAltFill />
          </View>
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default SliderButton;

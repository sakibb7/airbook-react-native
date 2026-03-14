import {
  FlatList,
  Image,
  Pressable,
  Text,
  View,
  ViewToken,
} from "react-native";
import React from "react";
import Animated, {
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated";
import { onbordingSliderData } from "@/constants/data";
import OnBoardingSliderItem, {
  ItemProps,
} from "@/components/ui/OnBoardingSliderItem";
import Pagination from "@/components/ui/Pagination";
import SliderButton from "@/components/ui/SliderButton";
import star from "@/assets/images/star2.png";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColorScheme } from "nativewind";

const OnBoardingSlider = () => {
  const { colorScheme } = useColorScheme();
  const flatListRef = useAnimatedRef<FlatList<ItemProps>>();
  const x = useSharedValue(0);
  const flatListIndex = useSharedValue(0);

  const onViewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: ViewToken[];
  }) => {
    if (viewableItems[0].index !== null) {
      flatListIndex.value = viewableItems[0].index;
    }
  };

  const progressWidth = useDerivedValue(() => {
    if (flatListIndex.value === 0) return "0%";
    if (flatListIndex.value === 1) return "33%";
    if (flatListIndex.value === 2) return "66%";
    return "100%";
  });

  const animatedProgressStyle = useAnimatedStyle(() => {
    return {
      width: progressWidth.value,
    };
  });

  const isLastItem = useAnimatedStyle(() => {
    return {
      display: progressWidth.value === "100%" ? "none" : "flex",
    };
  });

  const showLinks = useAnimatedStyle(() => {
    return {
      display: progressWidth.value === "100%" ? "flex" : "none",
    };
  });

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      x.value = event.contentOffset.x;
    },
  });
  // Define your primary color

  // Generate animated styles for all four circles
  const circleStyles = Array(4)
    .fill(0)
    .map((_, index) =>
      useAnimatedStyle(() => ({
        backgroundColor:
          flatListIndex.value >= index
            ? "#613BFF"
            : colorScheme === "dark"
            ? "#242424"
            : "#ffff",
      }))
    );

  return (
    <SafeAreaView className=" h-full bg-b50 dark:bg-n50 flex-row justify-center items-start  ">
      <Image source={star} className=" absolute left-6 top-[7%]" />
      <Image source={star} className=" absolute right-6 top-[7%]" />
      <Image source={star} className=" absolute right-8 top-[48%]" />

      <View className=" items-center justify-center absolute top-12 ">
        <View className="relative h-1 w-[200px] rounded-full bg-white dark:bg-n75">
          <Animated.View
            className="progress absolute left-0 top-0 h-1 bg-p1"
            style={[animatedProgressStyle, { zIndex: 1 }]}
          />
          {Array.from({ length: 4 }).map((_, index) => (
            <Animated.View
              key={index}
              className="absolute -top-1 h-3 w-3 rounded-full"
              style={[
                circleStyles[index],
                {
                  left:
                    index === 0
                      ? "0%"
                      : index === 1
                      ? "33%"
                      : index === 2
                      ? "67%"
                      : "100%",
                },
              ]}
            />
          ))}
        </View>
      </View>
      <View className="  " style={{ zIndex: 1 }}>
        <View className="flex items-center justify-center">
          <Animated.FlatList
            ref={flatListRef}
            data={onbordingSliderData}
            onScroll={onScroll}
            keyExtractor={(item) => `key:${item.id}`}
            renderItem={({ item, index }) => {
              return <OnBoardingSliderItem item={item} idx={index} />;
            }}
            scrollEventThrottle={16}
            horizontal={true}
            bounces={false}
            pagingEnabled={true}
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={{
              minimumViewTime: 300,
              viewAreaCoveragePercentThreshold: 10,
            }}
          />
        </View>
      </View>
      <View className=" px-6 absolute bottom-8 left-0 right-0  ">
        <Animated.View
          className="flex-row justify-between items-center  "
          style={[isLastItem]}
        >
          <Animated.View className={``}>
            <Pagination onbordingSliderData={onbordingSliderData} x={x} />
          </Animated.View>

          <Animated.View className="">
            <SliderButton
              flatListRef={flatListRef}
              flatListIndex={flatListIndex}
              dataLength={onbordingSliderData.length}
              x={x}
            />
          </Animated.View>
        </Animated.View>
        <Animated.View className="flex-col w-full " style={[showLinks]}>
          <Pressable
            onPress={() => router.push("/SelectCountry" as any)}
            className="bg-p1 w-full rounded-xl"
          >
            <Text className="text-center text-base font-semibold text-white py-3 ">
              Create Account
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/SignIn" as any)}
            className="bg-b50 w-full rounded-xl mt-2 border border-p1 dark:bg-n75 dark:border-n75"
          >
            <Text className="text-center text-base font-semibold  py-3 dark:text-white ">
              Sign In
            </Text>
          </Pressable>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default OnBoardingSlider;

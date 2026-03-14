import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
} from "react-native";
import React from "react";
import Animated, {
  clamp,
  interpolate,
  runOnJS,
  SharedValue,
  useAnimatedProps,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

const _spacing = 40;
const _rulerHeight = 32;
const _rulerWidth = 10;
const _itemSize = _rulerWidth + _spacing;
const { width } = Dimensions.get("window");

function RulerLine({
  index,
  scrollX,
}: {
  index: number;
  scrollX: SharedValue<number>;
}) {
  const stylez = useAnimatedStyle(() => {
    return {
      //   height: interpolate(
      //     scrollX.value,
      //     [index - 1, index, index + 1],
      //     [_rulerHeight - 2, _rulerHeight, _rulerHeight - 2]
      //   ),
      // transform: [
      //   {
      //     scaleX: interpolate(
      //       scrollX.value,
      //       [index - 1, index, index + 1],
      //       [0.98, 1, 0.98]
      //     ),
      //   },
      // ],
    };
  });
  return (
    <Animated.View
      style={[
        {
          opacity: 0.5,
        },
        stylez,
      ]}
    >
      <Text className=" text-lg"> {index}</Text>
    </Animated.View>
  );
}

type RulerProps = {
  onChange?: (value: number) => void;
};

const Ruler = ({ onChange }: RulerProps) => {
  const data = [...Array(61).keys()];
  const scrollX = useSharedValue(0);
  const onScrollHandler = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = clamp(e.contentOffset.x / _itemSize, 0, data.length - 1);
      console.log(scrollX.value);
    },
    onMomentumEnd: (e) => {
      //set some state

      if (onChange) {
        runOnJS(onChange)(scrollX.value);
      }
    },
  });
  return (
    <View className="h-[120px] justify-center items-center">
      <View>
        <Animated.FlatList
          data={data}
          keyExtractor={(item) => String(item)}
          decelerationRate={"fast"}
          snapToInterval={_itemSize}
          showsVerticalScrollIndicator={false}
          renderItem={({ index }) => {
            return (
              <View style={{ height: 40 }}>
                <RulerLine index={index} scrollX={scrollX} />
              </View>
            );
          }}
          onScroll={onScrollHandler}
          scrollEventThrottle={1000 / 60} //~16ms
          pagingEnabled={true}
        />

        <LinearGradient
          style={[StyleSheet.absoluteFillObject]}
          colors={["#efebff", "#ffffff00", "#ffffff00", "#efebff"]}
          start={[0.5, 0]} // Top center
          end={[0.5, 1]} // Bottom center
          locations={[0, 0.2, 0.8, 1]} // Adjust the transition points
          pointerEvents="none"
        />
      </View>
    </View>
  );
};

export default Ruler;

const styles = StyleSheet.create({});

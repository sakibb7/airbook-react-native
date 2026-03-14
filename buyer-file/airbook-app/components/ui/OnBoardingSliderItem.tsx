import {
  Image,
  ImageSourcePropType,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import React from "react";
import { rMS } from "@/styles/responsive";
import RotateBg from "./RotateBg";
import dashedCircle from "@/assets/images/dashed-circle.png";

export type ItemProps = {
  id: number;
  img: ImageSourcePropType;
  title: string;
  description: string;
};

type Props = {
  item: ItemProps;
  idx: number;
};

const OnBoardingSliderItem = ({ item, idx }: Props) => {
  const { width: SCREEN_WIDTH } = useWindowDimensions();
  return (
    <View className="pt-8" style={{ zIndex: 1 }}>
      <View
        className="relative flex justify-center items-center "
        style={{ paddingTop: rMS(40, 3) }}
      >
        <RotateBg />
        <Image source={dashedCircle} className="absolute left-0 top-16" />
        <Image source={item.img} className="" />
      </View>
      <View className="" style={{ marginTop: rMS(-130) }}>
        <View
          style={{ width: SCREEN_WIDTH * 0.9, margin: SCREEN_WIDTH * 0.05 }}
          className=" justify-start items-start flex bg-white px-6 rounded-3xl pt-6 pb-8 dark:bg-n0 "
        >
          <Text
            style={{ fontSize: rMS(28) }}
            className=" font-bold text-start dark:text-white "
          >
            {item.title}
          </Text>
          <Text className="text-start pt-3 text-base text-g50 opacity-80 dark:text-n500">
            {item.description}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default OnBoardingSliderItem;

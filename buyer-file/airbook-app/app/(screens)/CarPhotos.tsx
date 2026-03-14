import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import React, { useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import carImg1 from "@/assets/images/car-photos-1.png";
import carImg2 from "@/assets/images/car-photos-2.png";
import carImg3 from "@/assets/images/car-photos-3.png";
import carImg4 from "@/assets/images/car-photos-4.png";
import carImg5 from "@/assets/images/car-photos-5.png";
import carImg6 from "@/assets/images/car-photos-6.png";
import carImg7 from "@/assets/images/car-photos-7.png";
import carImg8 from "@/assets/images/car-photos-8.png";
import carImg9 from "@/assets/images/car-photos-9.png";
import carImg10 from "@/assets/images/car-photos-10.png";
import carImg11 from "@/assets/images/car-photos-11.png";
import carImg12 from "@/assets/images/car-photos-12.png";
import { useColorScheme } from "nativewind";
import sliderImg from "@/assets/images/car-slider-img.png";
import { PhX } from "@/assets/icons/XIcon";

const images = [
  carImg1,
  carImg2,
  carImg3,
  carImg4,
  carImg5,
  carImg6,
  carImg7,
  carImg8,
  carImg9,
  carImg10,
  carImg11,
  carImg12,
];

const CarPhotos = () => {
  const { colorScheme } = useColorScheme();
  const [modalVisible, setModalVisible] = useState(false);
  const { width } = Dimensions.get("window");
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground} className="w-full h-[250px] " />
          </View>
          <PageTitle pageName="Car Photos" />
        </View>
        <View className="px-6 pt-16 pb-6 flex-row flex-wrap justify-between ">
          {images.map((image, index) => (
            <Pressable
              className={`  mt-4 bg-white rounded-xl`}
              style={{ width: (width - 56) * 0.49 }}
              onPress={() => setModalVisible(true)}
              key={`${index}`}
            >
              <Image source={image} className="rounded-lg w-full " />
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Modal visible={modalVisible} transparent={true}>
        <View
          className="h-full justify-center items-center"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View>
            <Image source={sliderImg} className="rounded-2xl" />
          </View>
          <Pressable
            onPress={() => setModalVisible(false)}
            className="bg-n70 rounded-full p-2 mt-8"
          >
            <PhX color="white" size="20px" />
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};

export default CarPhotos;

const styles = StyleSheet.create({});

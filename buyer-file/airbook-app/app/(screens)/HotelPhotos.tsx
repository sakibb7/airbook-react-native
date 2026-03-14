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
import hotelImg1 from "@/assets/images/hotel-gallery-img-1.png";
import hotelImg2 from "@/assets/images/hotel-gallery-img-2.png";
import hotelImg3 from "@/assets/images/hotel-gallery-img-3.png";
import hotelImg4 from "@/assets/images/hotel-gallery-img-4.png";
import hotelImg5 from "@/assets/images/hotel-gallery-img-5.png";
import hotelImg6 from "@/assets/images/hotel-gallery-img-6.png";
import hotelImg7 from "@/assets/images/hotel-gallery-img-7.png";
import hotelImg8 from "@/assets/images/hotel-gallery-img-8.png";
import hotelImg9 from "@/assets/images/hotel-gallery-img-9.png";
import hotelImg10 from "@/assets/images/hotel-gallery-img-10.png";
import hotelImg11 from "@/assets/images/hotel-gallery-img-11.png";
import hotelImg12 from "@/assets/images/hotel-gallery-img-12.png";
import { useColorScheme } from "nativewind";
import sliderImg from "@/assets/images/slider-img.png";
import { PhX } from "@/assets/icons/XIcon";

const images = [
  hotelImg1,
  hotelImg2,
  hotelImg3,
  hotelImg4,
  hotelImg5,
  hotelImg6,
  hotelImg7,
  hotelImg8,
  hotelImg9,
  hotelImg10,
  hotelImg11,
  hotelImg12,
];

const HotelPhotos = () => {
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
          <PageTitle pageName="Hotel Photos" />
        </View>
        <View className=" pt-16 pb-6 flex-row flex-wrap px-6 justify-between ">
          {images.map((image, index) => (
            <Pressable
              className={`  pt-4`}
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
                ? "rgba(255, 255, 255, .5)"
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

export default HotelPhotos;

const styles = StyleSheet.create({});

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import React from "react";
import { router } from "expo-router";
import { EvilIcons } from "@expo/vector-icons";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import { hotelDetailsSlider } from "@/constants/data";
import { PhShareNetwork } from "@/assets/icons/ShareNetwork";
import Dot from "@/components/ui/Dot";
import { PhStarFill } from "@/assets/icons/StarIcon";
import { PhHeartStraight } from "@/assets/icons/HeartIcon";
import galleryImg1 from "@/assets/images/hotel-gallery-img-1.png";
import galleryImg2 from "@/assets/images/hotel-gallery-img-2.png";
import galleryImg3 from "@/assets/images/hotel-gallery-img-3.png";
import galleryImg4 from "@/assets/images/hotel-gallery-img-4.png";
import { PhWifiHigh } from "@/assets/icons/WifiHigh";
import userImg from "@/assets/images/review-user.png";
import FormField from "@/components/inputFields/FormField";
import { LinearGradient } from "expo-linear-gradient";

const HotelDetails = () => {
  const { width: SCREEN_WIDTH } = useWindowDimensions();
  const x = useSharedValue(0);

  const onScrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      x.value = event.contentOffset.x;
    },
  });
  return (
    <View>
      <ScrollView className="  ">
        <View>
          <Animated.FlatList
            data={hotelDetailsSlider}
            keyExtractor={(item) => String(item.id)}
            horizontal
            bounces={false}
            pagingEnabled={true}
            onScroll={onScrollHandler}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={{ width: SCREEN_WIDTH }}>
                <Image source={item.img} className="w-full" />
                <LinearGradient
                  style={[StyleSheet.absoluteFillObject]}
                  colors={["#000", "#ffffff00", "#ffffff00"]}
                  start={[0.5, 1]} // Bottom center
                  end={[0.5, 0]} // Top center
                  locations={[0, 0.6, 0.8]}
                  pointerEvents="none"
                />
              </View>
            )}
          />

          <View className=" justify-center items-center -mt-16 pb-20">
            <Animated.View className={``}>
              <View className="flex-row justify-start items-center  ">
                {hotelDetailsSlider.map((_, index) => {
                  return <Dot key={index} index={index} x={x} />;
                })}
              </View>
            </Animated.View>
          </View>
        </View>

        <View className="flex-row justify-between items-center absolute top-12 left-6 right-6">
          <View className="flex-row justify-start items-center gap-x-6">
            <Pressable onPress={() => router.back()}>
              <Text className="bg-white rounded-full flex-row justify-center items-center w-8 h-8">
                <EvilIcons name="chevron-left" size={32} color="black" />
              </Text>
            </Pressable>

            <View className="  ">
              <Text
                className="text-[28px] text-white"
                style={{ fontFamily: "Lato_700Bold" }}
              >
                Hotel Details
              </Text>
            </View>
          </View>

          <View>
            <Pressable className="flex items-center  justify-center rounded-full border border-white p-2 text-white">
              <PhShareNetwork color="white" size="16" />
            </Pressable>
          </View>
        </View>

        <View className="relative z-10 -mt-14 rounded-b-3xl rounded-t-3xl bg-white px-6 pb-6 dark:bg-n0">
          <View className="flex-row items-center justify-center py-2">
            <View className="h-1 w-16 rounded-full bg-[#D9D9D9]"></View>
          </View>
          <View className="flex-row items-center justify-between py-4">
            <View className="">
              <Text className="text-2xl font-semibold dark:text-white">
                Sunset Paradise Hotel
              </Text>
              <View className="flex-row items-center justify-start gap-x-1 pt-2">
                <View className="flex-row items-center justify-start gap-x-1 rounded-md bg-b50 dark:bg-n50 px-2 py-px">
                  <PhStarFill color="#613bff" size="14px" />
                  <Text className="text-xs dark:text-white">4.5</Text>
                </View>
                <Text className="text-xs text-n400 dark:text-n500">
                  ( 2365 reviews )
                </Text>
              </View>
            </View>
            <View className="flex items-center justify-center rounded-full bg-b50 p-2  dark:bg-n50">
              <PhHeartStraight color="#613bff" size="16px" />
            </View>
          </View>
          <View className="flex-row items-center justify-start gap-x-3 border-b border-dashed border-n100 pb-4  dark:border-n70">
            <Text className="text-2xl font-semibold dark:text-white">
              $150.00
            </Text>
            <Text className="line-through opacity-20 text-2xl font-semibold">
              $175,00
            </Text>
          </View>
          <View className="flex flex-col gap-y-7 pt-4">
            <View className="">
              <Text className="text-lg font-semibold dark:text-white">
                Description
              </Text>
              <Text className="pt-1 text-sm text-n400 dark:text-n500">
                Elevate your style with the Urban Blend Long Sleeve Shirt, a
                perfect blend of urban sophistication and contemporary comfort.
                Crafted with meticulous attention to detail, this shirt is
                designed to make a statement in any setting.
                <Text className="font-semibold text-p1">Read More</Text>
              </Text>
            </View>
            <View className="">
              <Text className="text-lg font-semibold dark:text-white">
                Gallery
              </Text>
              <View className="flex-row items-center justify-between pt-3">
                <Image
                  source={galleryImg1}
                  className="h-[72px] w-[90px] rounded-lg"
                />
                <Image
                  source={galleryImg2}
                  className="h-[72px] w-[90px] rounded-lg"
                />
                <Image
                  source={galleryImg3}
                  className="h-[72px] w-[90px] rounded-lg"
                />
                <Pressable
                  onPress={() => router.push("/HotelPhotos" as any)}
                  className=""
                >
                  <Image
                    source={galleryImg4}
                    className="h-[72px] w-[90px] rounded-lg"
                  />
                  <View
                    className="absolute top-0 left-0 right-0 bottom-0 flex-row items-center justify-center rounded-lg "
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
                  >
                    <Text className=" font-semibold text-white text-center">
                      20 More
                    </Text>
                  </View>
                </Pressable>
              </View>
            </View>
            <View className="">
              <Text className="text-lg font-semibold dark:text-white">
                Hotel Facilities
              </Text>
              <View className="flex-row items-center justify-between pt-3">
                <View className="flex flex-col items-center justify-center gap-2">
                  <View className="flex items-center justify-center rounded-full bg-b50 p-3  !leading-none text-p1 dark:bg-n50">
                    <PhWifiHigh color="#613bff" size="20px" />
                  </View>
                  <Text className="text-sm text-n400 dark:text-n500">
                    Free Wi-Fi
                  </Text>
                </View>
                <View className="flex flex-col items-center justify-center gap-2">
                  <View className="flex items-center justify-center rounded-full bg-b50 p-3 text-xl !leading-none text-p1 dark:bg-n50">
                    {/* <i className="ph ph-barbell"></i> */}
                    <PhWifiHigh color="#613bff" size="20px" />
                  </View>
                  <Text className="text-sm text-n400 dark:text-n500">
                    Fitness Center
                  </Text>
                </View>
                <View className="flex flex-col items-center justify-center gap-2">
                  <View className="flex items-center justify-center rounded-full bg-b50 p-3 text-xl !leading-none text-p1 dark:bg-n50">
                    {/* <i className="ph ph-car-profile"></i> */}
                    <PhWifiHigh color="#613bff" size="20px" />
                  </View>
                  <Text className="text-sm text-n400 dark:text-n500">
                    Parking
                  </Text>
                </View>
                <View className="flex flex-col items-center justify-center gap-2">
                  <View className="flex items-center justify-center rounded-full bg-b50 p-3 text-xl !leading-none text-p1 dark:bg-n50">
                    {/* <i className="ph ph-headphones"></i> */}
                    <PhWifiHigh color="#613bff" size="20px" />
                  </View>
                  <Text className="text-sm text-n400 dark:text-n500">
                    24/7 Service
                  </Text>
                </View>
              </View>
            </View>

            <View className="">
              <View className="w-full">
                <View className="flex-row justify-between items-center gap-x-2">
                  <View className="flex-1">
                    <FormField
                      isTitle={true}
                      title="Check in"
                      placeholder="Check in"
                    />
                  </View>
                  <View className="flex-1">
                    <FormField
                      isTitle={true}
                      title="Check out"
                      placeholder="Check out"
                    />
                  </View>
                </View>
                <View className="flex-row justify-between items-center gap-x-2">
                  <View className="flex-1">
                    <FormField
                      isTitle={true}
                      title="Adult"
                      placeholder="Adult"
                    />
                  </View>
                  <View className="flex-1">
                    <FormField
                      isTitle={true}
                      title="Children"
                      placeholder="Children"
                    />
                  </View>
                </View>
              </View>
            </View>
            <View className="pb-28">
              <View className="flex-row items-center justify-between">
                <Text className="text-lg font-semibold dark:text-white">
                  Reviews
                </Text>
                <Pressable>
                  <Text className="text-sm font-semibold text-p1">
                    View All
                  </Text>
                </Pressable>
              </View>
              <View className="flex flex-col gap-y-2 pt-3">
                <View className="rounded-3xl border border-n100 p-5 dark:border-n70">
                  <View className="flex-row items-center justify-start gap-x-2">
                    <Image source={userImg} className="rounded-full" />
                    <View className="">
                      <Text className="font-semibold dark:text-white">
                        Emily Chen
                      </Text>
                      <Text className="text-xs text-n400 dark:text-n500">
                        1 week ago
                      </Text>
                    </View>
                  </View>
                  <View className="flex-row items-center justify-start gap-2 pt-2">
                    <View className="flex-row items-center justify-start gap-x-1 text-xs text-p1">
                      <PhStarFill color="#613bff" size="14px" />
                      <PhStarFill color="#613bff" size="14px" />
                      <PhStarFill color="#613bff" size="14px" />
                      <PhStarFill color="#613bff" size="14px" />
                      <PhStarFill color="#613bff" size="14px" />
                    </View>
                    <Text className="text-xs text-n400 dark:text-n500">
                      4.5 Stars
                    </Text>
                  </View>
                  <Text className="pt-4 text-xs text-n400 dark:text-n500">
                    The hotel is lovely and the staff are super friendly. The
                    location is great and the room is comfortable. I would
                    recommend this hotel to anyone traveling to the area.
                  </Text>
                  <View className="flex-row items-center justify-start gap-2 pt-2">
                    <Image
                      source={galleryImg1}
                      className="h-[72px] w-20 rounded-lg"
                    />
                    <Image
                      className="h-[72px] w-20 rounded-lg"
                      source={galleryImg2}
                    />
                    <Image
                      source={galleryImg3}
                      className="h-[72px] w-20 rounded-lg"
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <View className=" absolute bottom-0 left-0 right-0">
        <View className="flex-row items-center justify-between rounded-t-3xl  bg-white p-6 dark:bg-n50 border-t border-x border-neutral-200 dark:border-n70">
          <View className="w-1/2">
            <Text className="text-nowrap text-sm font-semibold text-n400 dark:text-n500">
              Total price: 1 person
            </Text>
            <Text className="text-2xl font-bold dark:text-white text-p1">
              $1,700,00
            </Text>
          </View>
          <Pressable
            className="w-1/2"
            onPress={() => router.push("/HotelConfirmPay" as any)}
          >
            <Text className="block  rounded-lg bg-p1 py-3 text-center font-semibold text-white">
              Continue
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default HotelDetails;

const styles = StyleSheet.create({});

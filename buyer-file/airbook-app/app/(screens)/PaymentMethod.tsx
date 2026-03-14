import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import BottomLink from "@/components/Buttons/BottomLink";
import { router } from "expo-router";
import { PhPlus } from "@/assets/icons/Plus";
import { paymentMethods } from "@/constants/data";
import { PhRadioButton } from "@/assets/icons/RadioButton";
import RotateCheckCircle from "@/components/ui/RotateCheckCircle";
import { useColorScheme } from "nativewind";

const PaymentMethod = () => {
  const [selected, setSlected] = useState(0);
  const [confirmModal, setConfirmModal] = useState(false);
  const { colorScheme } = useColorScheme();
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute -top-20 left-0 right-0  ">
            <Image source={topBgBackground} className="w-full h-[250px] " />
          </View>
          <PageTitle
            pageName="Payment Method"
            isRightIcon={true}
            link="/AddNewPayment"
          >
            <PhPlus color="white" size="16px" />
          </PageTitle>
        </View>
        <View className=" flex flex-col gap-y-2 pt-20 px-6">
          {paymentMethods.map((item, idx) => (
            <Pressable
              onPress={() => setSlected(idx)}
              key={`${idx}`}
              className={`flex-row items-center justify-between rounded-full border border-white bg-white p-4 dark:border-n0 dark:bg-n0 ${
                selected === idx ? "border-p1" : ""
              }`}
            >
              <View className="flex-row items-center justify-start gap-x-2">
                <View className="flex w-8 h-8 items-center  justify-center rounded-full bg-b50 dark:bg-n50">
                  <Image source={item.icon} />
                </View>
                <Text className="text-base font-medium text-n50 dark:text-white ">
                  {item.name}
                </Text>
              </View>
              <View className="flex-row items-center justify-start">
                <Text className="font-semibold pr-2 text-p1">
                  {item.balance}
                </Text>

                <PhRadioButton
                  color={selected === idx ? "#613bff" : "#A6A6A6"}
                  size="20px"
                  type={selected === idx ? "fill" : "default"}
                />
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
      <View className="absolute bottom-0 left-0 right-0">
        <View className="rounded-t-3xl bg-white p-6 dark:bg-n6">
          <Pressable onPress={() => setConfirmModal(true)}>
            <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
              Confirm
            </Text>
          </Pressable>
        </View>
      </View>

      <Modal visible={confirmModal} transparent={true}>
        <View
          className="h-full justify-center items-center px-6"
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? "rgba(255, 255, 255, .1)"
                : "rgba(9, 9, 9, .8)",
          }}
        >
          <View className="rounded-2xl bg-b50 p-7 dark:bg-n50  ">
            <View className=" justify-center items-center">
              <RotateCheckCircle />
            </View>
            <Text className="pt-8 text-3xl font-bold dark:text-white text-center">
              Top Up Successfully !
            </Text>

            <Text className="pt-3 text-sm font-semibold dark:text-white text-center">
              Please wait...
            </Text>
            <Text className="pt-5 text-[13px] text-n400 dark:text-n500 text-center">
              Your booking has been successfully canceled. Thank you for using
              our service!
            </Text>

            <View className=" pt-6">
              <Pressable
                className=""
                onPress={() => {
                  setConfirmModal(false);
                  router.push("/Wallet" as any);
                }}
              >
                <Text className="block w-full rounded-lg bg-p1 py-3 text-center font-semibold text-white">
                  Ok
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({});

import { Image, ScrollView, StyleSheet, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape2.png";
import visaImg from "@/assets/images/visa-card.png";
import FormField from "@/components/inputFields/FormField";
import BottomLink from "@/components/Buttons/BottomLink";

const AddNewPayment = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image source={topBgBackground} className="w-full  " />
          </View>
          <PageTitle pageName="Top Up Wallet" />
        </View>
        <View className="pt-6 px-6 flex-row items-center justify-center">
          <Image source={visaImg} className="w-full" />
        </View>
        <View className="px-6 pt-7 ">
          <View className="">
            <View className="">
              <FormField
                isTitle={true}
                title="Card Holder Number"
                placeholder="John Smith"
              />
            </View>

            <View className="pt-4">
              <FormField
                isTitle={true}
                title="Card Number"
                placeholder="******465465"
              />
            </View>
            <View className="flex-row justify-between items-center gap-x-2">
              <View className="flex-1 pt-4">
                <FormField
                  isTitle={true}
                  title="Date of issue"
                  placeholder="15/05/2024"
                />
              </View>
              <View className="flex-1 pt-4">
                <FormField
                  isTitle={true}
                  title="Expire Date"
                  placeholder="15/05/2024"
                />
              </View>
            </View>
            <View className="pt-4">
              <FormField
                isTitle={true}
                title="Contry"
                placeholder="Select Country"
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomLink link="PaymentMethod" linkName="Save" />
    </View>
  );
};

export default AddNewPayment;

const styles = StyleSheet.create({});

import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import PageTitle from "@/components/ui/PageTitle";
import topBgBackground from "@/assets/images/top-bg-shape.png";
import BottomLink from "@/components/Buttons/BottomLink";

const TermsConditions = () => {
  return (
    <View className="bg-b50 min-h-full dark:bg-n50 dark:text-white">
      <ScrollView className="">
        <View className="pb-16">
          <View className=" absolute w-full top-0 left-0 right-0 ">
            <Image
              source={topBgBackground}
              className="w-full h-[250px] -mt-20"
            />
          </View>
          <PageTitle pageName="Terms and Conditions" />
        </View>
        <View className="flex flex-col gap-y-7 pt-6 px-6 pb-28">
          <View className="">
            <Text className="text-xl font-semibold dark:text-white">
              User Agreement
            </Text>
            <Text className="pt-4 text-sm text-n400 dark:text-n500">
              By accessing and using our services, you agree to abide by our
              terms and conditions. This includes not engaging in any
              unauthorized use of our platform, respecting intellectual property
              rights, and adhering to all applicable laws and regulations. We
              reserve the right to modify these terms at any time and will
              notify users of any significant changes.
            </Text>
          </View>
          <View className="">
            <Text className="text-xl font-semibold dark:text-white">
              Privacy and Security
            </Text>
            <Text className="pt-4 text-sm text-n400 dark:text-n500">
              Your privacy and the security of your personal information are our
              top priorities. We implement advanced security measures, including
              encryption and secure servers, to protect your data from
              unauthorized access. We adhere to strict privacy laws and
              regulations to ensure your information is handled responsibly. We
              do not share your personal details with third parties without your
              consent. For more information on how we collect, use, and protect
              your data, please refer to our detailed privacy policy.
            </Text>
          </View>
          <View className="">
            <Text className="text-xl font-semibold dark:text-white">
              Service Usage Guidelines
            </Text>
            <Text className="pt-4 text-sm text-n400 dark:text-n500">
              To ensure a positive experience for all users, please adhere to
              our service usage guidelines. Services are intended for lawful and
              personal use only; any commercial exploitation or unauthorized
              distribution is prohibited. You must not engage in activities that
              disrupt or damage the service, including but not limited to
              hacking or spamming. Respect the intellectual property rights of
              others and do not share or distribute content without proper
              authorization. We reserve the right to enforce these guidelines
              and take action if necessary.
            </Text>
          </View>
        </View>
      </ScrollView>
      <BottomLink linkName="Continue" link="/WelcomeAirbook" />
    </View>
  );
};

export default TermsConditions;

const styles = StyleSheet.create({});

import {
  NativeSyntheticEvent,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from "react-native";
import React, { useRef } from "react";

type Nullable<T> = T | null;

const OtpInputField = ({ disabled }: { disabled: boolean }) => {
  const inputRefs = useRef<Array<Nullable<TextInput>>>([]);

  const handleChange = (text: string, idx: number) => {
    if (text.length !== 0) {
      return inputRefs?.current[idx + 1]?.focus();
    }
    return inputRefs?.current[idx - 1]?.focus();
  };

  const handleBackspace = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
    idx: number
  ) => {
    const { nativeEvent } = event;
    if (nativeEvent.key === "Backspace") {
      handleChange("", idx);
    }
  };

  return (
    <View className="pt-7">
      <Text className=" text-base font-semibold dark:text-white !leading-none">
        Code
      </Text>
      <View className="flex flex-row justify-start items-center gap-2 pt-3 pb-3">
        {[...new Array(5)].map((item, idx) => (
          <View
            key={idx}
            className="h-[54px] w-12 rounded-xl border-x border-b-2 border-t border-n50 bg-white p-3.5 text-n50  dark:border-n400 dark:bg-n0 dark:text-white "
          >
            <TextInput
              ref={(ref) => {
                if (ref && !inputRefs.current.includes(ref)) {
                  inputRefs.current = [...inputRefs.current, ref];
                }
              }}
              className="text-center text-xl font-semibold dark:text-white "
              maxLength={1}
              contextMenuHidden
              selectTextOnFocus
              editable={!disabled}
              keyboardType="number-pad"
              testID={`OTPInput-${idx}`}
              onChangeText={(text) => handleChange(text, idx)}
              onKeyPress={(event) => handleBackspace(event, idx)}
            />
          </View>
        ))}
      </View>

      <Text className="pt-4 text-sm text-n400 dark:text-n500">
        Didn’t get a code? <Text className="text-p1"> Resend</Text>
      </Text>
    </View>
  );
};

export default OtpInputField;

import React, { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  secure?: boolean;
}

const CustomInput: React.FC<Props> = ({
  placeholder,
  icon,
  secure = false,
}) => {
  const [hidePassword, setHidePassword] = useState(secure);

  return (
    <View style={styles.container}>

      <Ionicons name={icon} size={20} color="#777" style={styles.leftIcon} />

      <TextInput
        placeholder={placeholder}
        style={styles.input}
        secureTextEntry={hidePassword}
        placeholderTextColor="#999"
      />

      {secure && (
        <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
          <Ionicons
            name={hidePassword ? "eye-off-outline" : "eye-outline"}
            size={20}
            color="#777"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAEAEA",
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
    marginHorizontal: 30,
  },
  leftIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
});
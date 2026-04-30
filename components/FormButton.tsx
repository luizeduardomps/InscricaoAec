import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface FormButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export const FormButton = ({
  title,
  onPress,
  disabled = false,
}: FormButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled ? styles.buttonDisabled : null]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#4DA8DA",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: "#555555",
    opacity: 0.7,
  },
  buttonText: {
    color: "#1E2128",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});

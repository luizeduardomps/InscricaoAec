import React from "react";
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
} from "react-native";

// Estende as propriedades nativas do TextInput e adiciona as nossas
interface FormInputProps extends TextInputProps {
  label: string;
  error?: string; // error é opcional
}

export const FormInput = ({ label, error, ...rest }: FormInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        placeholderTextColor="#666"
        {...rest} // Repassa props nativas como onChangeText, value, etc.
      />
      {/* Validação Visual: Exibe o erro se existir */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 8,
    letterSpacing: 1,
  },
  input: {
    backgroundColor: "#2A2E35",
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#3A3F47",
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
  },
  inputError: {
    borderColor: "#FF5C5C", // Destaque visual do erro
  },
  errorText: {
    color: "#FF5C5C",
    fontSize: 12,
    marginTop: 4,
    fontWeight: "500",
  },
});

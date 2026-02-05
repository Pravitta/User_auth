import React, { useState } from "react";
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, borderRadius } from "../theme";

const AnimatedView = Animated.createAnimatedComponent(View);

export default function Input({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "none",
  leftIcon,
  rightIcon,
  disabled = false,
  style,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isFilled, setIsFilled] = useState(!!value);

  const labelPosition = useSharedValue(value ? 1 : 0);
  const borderColor = useSharedValue(error ? colors.error[500] : colors.gray[600]);

  React.useEffect(() => {
    setIsFilled(!!value);
    labelPosition.value = withTiming(value || isFocused ? 1 : 0, { duration: 200 });
  }, [value, isFocused]);

  React.useEffect(() => {
    borderColor.value = withTiming(
      error ? colors.error[500] : isFocused ? colors.primary[500] : colors.gray[600],
      { duration: 200 }
    );
  }, [error, isFocused]);

  const animatedLabelStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: labelPosition.value * -20,
      },
      {
        scale: 0.8 + labelPosition.value * 0.2,
      },
    ],
    opacity: labelPosition.value === 0 ? 0.6 : 1,
  }));

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: borderColor.value,
  }));

  const handleFocus = () => {
    setIsFocused(true);
    labelPosition.value = withTiming(1, { duration: 200 });
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      labelPosition.value = withTiming(0, { duration: 200 });
    }
  };

  const displayValue = secureTextEntry && showPassword ? value : value;
  const actualSecureTextEntry = secureTextEntry && !showPassword;

  return (
    <View style={[styles.container, style]}>
      {label && (
        <AnimatedView style={[styles.labelContainer, animatedLabelStyle]}>
          <Text style={[styles.label, error && styles.labelError]}>{label}</Text>
        </AnimatedView>
      )}
      <AnimatedView style={[styles.inputContainer, animatedBorderStyle, isFocused && styles.inputFocused]}>
        {leftIcon && (
          <View style={styles.iconLeft}>
            {typeof leftIcon === "string" ? (
              <Ionicons name={leftIcon} size={20} color={isFocused ? colors.primary[500] : colors.gray[400]} />
            ) : (
              leftIcon
            )}
          </View>
        )}
        <TextInput
          style={[styles.input, leftIcon && styles.inputWithLeftIcon, (secureTextEntry || rightIcon) && styles.inputWithRightIcon]}
          value={displayValue}
          onChangeText={onChangeText}
          placeholder={!isFilled && !isFocused ? placeholder : ""}
          placeholderTextColor={colors.gray[400]}
          secureTextEntry={actualSecureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={handleFocus}
          onBlur={handleBlur}
          editable={!disabled}
          selectTextOnFocus={!disabled}
          {...props}
        />
        {secureTextEntry && (
          <TouchableOpacity
            style={styles.iconRight}
            onPress={() => setShowPassword(!showPassword)}
            activeOpacity={0.7}
          >
            <Ionicons name={showPassword ? "eye-off" : "eye"} size={20} color={colors.gray[400]} />
          </TouchableOpacity>
        )}
        {rightIcon && !secureTextEntry && (
          <View style={styles.iconRight}>
            {typeof rightIcon === "string" ? (
              <Ionicons name={rightIcon} size={20} color={colors.gray[400]} />
            ) : (
              rightIcon
            )}
          </View>
        )}
      </AnimatedView>
      {error && (
        <AnimatedView entering={FadeInDown} exiting={FadeOutUp}>
          <Text style={styles.errorText}>{error}</Text>
        </AnimatedView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  labelContainer: {
    position: "absolute",
    left: spacing.md,
    top: 16,
    zIndex: 1,
    backgroundColor: colors.dark.surface,
    paddingHorizontal: spacing.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.dark.textSecondary,
  },
  labelError: {
    color: colors.error[500],
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.dark.surfaceElevated,
    borderWidth: 2,
    borderColor: colors.gray[600],
    borderRadius: borderRadius.md,
    minHeight: 56,
  },
  inputFocused: {
    borderColor: colors.primary[500],
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.dark.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  inputWithLeftIcon: {
    paddingLeft: spacing.xs,
  },
  inputWithRightIcon: {
    paddingRight: spacing.xs,
  },
  iconLeft: {
    paddingLeft: spacing.md,
  },
  iconRight: {
    paddingRight: spacing.md,
  },
  errorText: {
    marginTop: spacing.xs,
    fontSize: 12,
    color: colors.error[500],
    fontWeight: "500",
  },
});

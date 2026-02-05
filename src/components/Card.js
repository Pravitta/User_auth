import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { colors, borderRadius, shadows, spacing } from "../theme";

export default function Card({ children, style, variant = "default", ...props }) {
  const cardStyles = [
    styles.card,
    variant === "elevated" && styles.cardElevated,
    variant === "outlined" && styles.cardOutlined,
    style,
  ];

  return (
    <Animated.View entering={FadeInDown.duration(300)} style={cardStyles} {...props}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.dark.surfaceElevated,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.dark.border,
  },
  cardElevated: {
    ...shadows.lg,
    borderWidth: 0,
  },
  cardOutlined: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: colors.dark.border,
  },
});

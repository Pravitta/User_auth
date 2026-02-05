import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Animated, { FadeInDown, FadeOutUp } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, borderRadius } from "../theme";

const AnimatedView = Animated.createAnimatedComponent(View);

export default function ErrorMessage({ message, style, onDismiss }) {
  if (!message) return null;

  return (
    <AnimatedView entering={FadeInDown} exiting={FadeOutUp} style={[styles.container, style]}>
      <Ionicons name="alert-circle" size={20} color={colors.error[500]} style={styles.icon} />
      <Text style={styles.text}>{message}</Text>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss} style={styles.dismissButton}>
          <Ionicons name="close" size={18} color={colors.error[500]} />
        </TouchableOpacity>
      )}
    </AnimatedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${colors.error[500]}15`,
    borderLeftWidth: 3,
    borderLeftColor: colors.error[500],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  icon: {
    marginRight: spacing.sm,
  },
  text: {
    flex: 1,
    fontSize: 14,
    color: colors.error[500],
    fontWeight: "500",
  },
  dismissButton: {
    padding: spacing.xs,
  },
});

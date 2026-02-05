import React, { useContext } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../auth/AuthContext";
import Button from "../components/Button";
import Card from "../components/Card";
import { colors, spacing, borderRadius, typography, shadows } from "../theme";

const AnimatedView = Animated.createAnimatedComponent(View);

export default function UserHomeScreen() {
  const { user, role, logout } = useContext(AuthContext);

  const features = [
    { icon: "person-outline", label: "Profile", color: colors.primary[500] },
    { icon: "document-text-outline", label: "Documents", color: colors.accent[500] },
    { icon: "calendar-outline", label: "Calendar", color: colors.success[500] },
    { icon: "settings-outline", label: "Settings", color: colors.gray[500] },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <LinearGradient
        colors={[colors.dark.background, colors.dark.surface]}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <AnimatedView entering={FadeInDown.duration(400)} style={styles.header}>
            <View style={styles.headerContent}>
              <View>
                <Text style={styles.greeting}>Hello,</Text>
                <Text style={styles.name}>{user?.email?.split("@")[0] || "User"}</Text>
              </View>
              <LinearGradient
                colors={[colors.primary[500], colors.accent[500]]}
                style={styles.avatar}
              >
                <Ionicons name="person" size={24} color="#FFFFFF" />
              </LinearGradient>
            </View>
          </AnimatedView>

          {/* Welcome Card */}
          <AnimatedView entering={FadeInDown.duration(400).delay(100)} style={styles.section}>
            <Card variant="elevated" style={styles.welcomeCard}>
              <LinearGradient
                colors={[colors.primary[500], colors.accent[500]]}
                style={styles.welcomeGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.welcomeContent}>
                  <Ionicons name="sparkles" size={32} color="#FFFFFF" />
                  <Text style={styles.welcomeTitle}>Welcome to your Dashboard</Text>
                  <Text style={styles.welcomeSubtitle}>
                    Everything you need is right here
                  </Text>
                </View>
              </LinearGradient>
            </Card>
          </AnimatedView>

          {/* Features Grid */}
          <AnimatedView entering={FadeInDown.duration(400).delay(200)} style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Access</Text>
            <View style={styles.featuresGrid}>
              {features.map((feature, index) => (
                <AnimatedView
                  key={index}
                  entering={FadeInDown.duration(300).delay(300 + index * 50)}
                  style={styles.featureCard}
                >
                  <Card variant="elevated" style={styles.featureCardContent}>
                    <View style={[styles.featureIconContainer, { backgroundColor: `${feature.color}20` }]}>
                      <Ionicons name={feature.icon} size={28} color={feature.color} />
                    </View>
                    <Text style={styles.featureLabel}>{feature.label}</Text>
                  </Card>
                </AnimatedView>
              ))}
            </View>
          </AnimatedView>

          {/* Account Info */}
          <AnimatedView entering={FadeInDown.duration(400).delay(400)} style={styles.section}>
            <Text style={styles.sectionTitle}>Account Information</Text>
            <Card variant="outlined" style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Ionicons name="mail-outline" size={20} color={colors.gray[400]} />
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={styles.infoValue} numberOfLines={1}>
                  {user?.email || "N/A"}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="person-outline" size={20} color={colors.gray[400]} />
                <Text style={styles.infoLabel}>Role:</Text>
                <Text style={styles.infoValue}>{role || "user"}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="checkmark-circle-outline" size={20} color={colors.success[500]} />
                <Text style={styles.infoLabel}>Status:</Text>
                <Text style={[styles.infoValue, { color: colors.success[500] }]}>Active</Text>
              </View>
            </Card>
          </AnimatedView>

          {/* Logout Button */}
          <AnimatedView entering={FadeInDown.duration(400).delay(500)} style={styles.logoutContainer}>
            <Button
              title="Sign Out"
              onPress={logout}
              variant="outline"
              size="lg"
              fullWidth
              icon={() => <Ionicons name="log-out-outline" size={20} color={colors.error[500]} />}
            />
          </AnimatedView>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    marginBottom: spacing.xl,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    ...typography.base,
    color: colors.dark.textSecondary,
  },
  name: {
    ...typography["2xl"],
    fontWeight: "700",
    color: colors.dark.text,
    marginTop: spacing.xs,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.md,
  },
  section: {
    marginBottom: spacing.xl,
  },
  welcomeCard: {
    padding: 0,
    overflow: "hidden",
  },
  welcomeGradient: {
    padding: spacing.xl,
  },
  welcomeContent: {
    alignItems: "center",
  },
  welcomeTitle: {
    ...typography.xl,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: spacing.md,
    textAlign: "center",
  },
  welcomeSubtitle: {
    ...typography.base,
    color: "#FFFFFF",
    opacity: 0.9,
    marginTop: spacing.xs,
    textAlign: "center",
  },
  sectionTitle: {
    ...typography.lg,
    fontWeight: "700",
    color: colors.dark.text,
    marginBottom: spacing.md,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing.xs,
  },
  featureCard: {
    width: "50%",
    padding: spacing.xs,
  },
  featureCardContent: {
    padding: spacing.lg,
    alignItems: "center",
  },
  featureIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  featureLabel: {
    ...typography.sm,
    color: colors.dark.text,
    fontWeight: "600",
    textAlign: "center",
  },
  infoCard: {
    padding: spacing.lg,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  infoLabel: {
    ...typography.sm,
    color: colors.dark.textSecondary,
    fontWeight: "600",
    minWidth: 60,
  },
  infoValue: {
    flex: 1,
    ...typography.base,
    color: colors.dark.text,
  },
  logoutContainer: {
    marginTop: spacing.md,
  },
});

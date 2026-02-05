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

export default function AdminHomeScreen() {
  const { user, role, logout } = useContext(AuthContext);

  const stats = [
    { label: "Total Users", value: "1,234", icon: "people", color: colors.primary[500] },
    { label: "Active Sessions", value: "89", icon: "pulse", color: colors.success[500] },
    { label: "Pending Tasks", value: "12", icon: "time", color: colors.warning[500] },
    { label: "System Health", value: "98%", icon: "heart", color: colors.error[500] },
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
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.name}>{user?.email?.split("@")[0] || "Admin"}</Text>
              </View>
              <LinearGradient
                colors={[colors.primary[500], colors.accent[500]]}
                style={styles.avatar}
              >
                <Ionicons name="person" size={24} color="#FFFFFF" />
              </LinearGradient>
            </View>
            <View style={styles.roleBadge}>
              <Ionicons name="shield-checkmark" size={16} color={colors.primary[500]} />
              <Text style={styles.roleText}>{role?.toUpperCase() || "ADMIN"}</Text>
            </View>
          </AnimatedView>

          {/* Stats Grid */}
          <AnimatedView entering={FadeInDown.duration(400).delay(100)} style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <AnimatedView
                key={index}
                entering={FadeInDown.duration(400).delay(200 + index * 50)}
                style={styles.statCard}
              >
                <Card variant="elevated" style={styles.statCardContent}>
                  <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}20` }]}>
                    <Ionicons name={stat.icon} size={24} color={stat.color} />
                  </View>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </Card>
              </AnimatedView>
            ))}
          </AnimatedView>

          {/* Quick Actions */}
          <AnimatedView entering={FadeInDown.duration(400).delay(300)} style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <Card variant="elevated" style={styles.actionsCard}>
              {[
                { icon: "people-outline", label: "Manage Users", color: colors.primary[500] },
                { icon: "settings-outline", label: "Settings", color: colors.gray[500] },
                { icon: "analytics-outline", label: "Analytics", color: colors.accent[500] },
                { icon: "notifications-outline", label: "Notifications", color: colors.warning[500] },
              ].map((action, index) => (
                <AnimatedView
                  key={index}
                  entering={FadeInDown.duration(300).delay(400 + index * 50)}
                  style={styles.actionItem}
                >
                  <View style={[styles.actionIconContainer, { backgroundColor: `${action.color}20` }]}>
                    <Ionicons name={action.icon} size={20} color={action.color} />
                  </View>
                  <Text style={styles.actionLabel}>{action.label}</Text>
                  <Ionicons name="chevron-forward" size={20} color={colors.gray[400]} />
                </AnimatedView>
              ))}
            </Card>
          </AnimatedView>

          {/* User Info Card */}
          <AnimatedView entering={FadeInDown.duration(400).delay(500)} style={styles.section}>
            <Card variant="outlined" style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Ionicons name="mail-outline" size={20} color={colors.gray[400]} />
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={styles.infoValue}>{user?.email || "N/A"}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="key-outline" size={20} color={colors.gray[400]} />
                <Text style={styles.infoLabel}>Role:</Text>
                <Text style={styles.infoValue}>{role || "N/A"}</Text>
              </View>
            </Card>
          </AnimatedView>

          {/* Logout Button */}
          <AnimatedView entering={FadeInDown.duration(400).delay(600)} style={styles.logoutContainer}>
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
    marginBottom: spacing.md,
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
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: `${colors.primary[500]}20`,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  roleText: {
    ...typography.xs,
    fontWeight: "700",
    color: colors.primary[500],
    letterSpacing: 1,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing.xs,
    marginBottom: spacing.xl,
  },
  statCard: {
    width: "50%",
    padding: spacing.xs,
  },
  statCardContent: {
    padding: spacing.md,
    alignItems: "center",
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  statValue: {
    ...typography.xl,
    fontWeight: "700",
    color: colors.dark.text,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.xs,
    color: colors.dark.textSecondary,
    textAlign: "center",
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.lg,
    fontWeight: "700",
    color: colors.dark.text,
    marginBottom: spacing.md,
  },
  actionsCard: {
    padding: spacing.md,
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.dark.border,
  },
  actionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  actionLabel: {
    flex: 1,
    ...typography.base,
    color: colors.dark.text,
    fontWeight: "500",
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

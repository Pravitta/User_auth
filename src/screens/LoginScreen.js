import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../auth/AuthContext";
import { loginSchema } from "../utils/validation";
import { extractErrorMessage } from "../utils/errorHandler";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";
import ErrorMessage from "../components/ErrorMessage";
import { colors, spacing, borderRadius, typography } from "../theme";

const AnimatedView = Animated.createAnimatedComponent(View);

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateField = (field, value) => {
    try {
      if (field === "email") {
        loginSchema.shape.email.parse(value);
      } else if (field === "password") {
        loginSchema.shape.password.parse(value);
      }
      setErrors((prev) => ({ ...prev, [field]: "" }));
      return true;
    } catch (error) {
      if (error.errors && error.errors[0]) {
        setErrors((prev) => ({ ...prev, [field]: error.errors[0].message }));
      }
      return false;
    }
  };

  const handleSubmit = async () => {
    setSubmitError("");
    setErrors({});

    // Validate all fields
    const emailValid = validateField("email", email);
    const passwordValid = validateField("password", password);

    if (!emailValid || !passwordValid) {
      return;
    }

    // Validate entire form
    try {
      const validatedData = loginSchema.parse({ email, password });
      setLoading(true);

      try {
        await login(validatedData.email.trim(), validatedData.password);
      } catch (error) {
        setSubmitError(extractErrorMessage(error));
      } finally {
        setLoading(false);
      }
    } catch (error) {
      if (error.errors) {
        const newErrors = {};
        error.errors.forEach((err) => {
          if (err.path) {
            newErrors[err.path[0]] = err.message;
          }
        });
        setErrors(newErrors);
      }
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <LinearGradient
        colors={[colors.dark.background, colors.dark.surface]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header Section */}
            <AnimatedView entering={FadeInDown.duration(600).delay(100)} style={styles.header}>
              <View style={styles.logoContainer}>
                <LinearGradient
                  colors={[colors.primary[500], colors.accent[500]]}
                  style={styles.logo}
                >
                  <Ionicons name="shield-checkmark" size={48} color="#FFFFFF" />
                </LinearGradient>
              </View>
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>Sign in to continue to your account</Text>
            </AnimatedView>

            {/* Login Form Card */}
            <AnimatedView entering={FadeInUp.duration(600).delay(200)} style={styles.formContainer}>
              <Card variant="elevated" style={styles.card}>
                {submitError && (
                  <ErrorMessage message={submitError} onDismiss={() => setSubmitError("")} />
                )}

                <Input
                  label="Email Address"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email) validateField("email", text);
                  }}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon="mail-outline"
                  error={errors.email}
                  autoComplete="email"
                />

                <Input
                  label="Password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) validateField("password", text);
                  }}
                  placeholder="Enter your password"
                  secureTextEntry
                  leftIcon="lock-closed-outline"
                  error={errors.password}
                  autoComplete="password"
                />

                <View style={styles.forgotPassword}>
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </View>

                <Button
                  title={loading ? "Signing In..." : "Sign In"}
                  onPress={handleSubmit}
                  variant="primary"
                  size="lg"
                  loading={loading}
                  fullWidth
                  style={styles.submitButton}
                />

                <View style={styles.divider}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>OR</Text>
                  <View style={styles.dividerLine} />
                </View>

                <View style={styles.footer}>
                  <Text style={styles.footerText}>Don't have an account? </Text>
                  <Text style={styles.footerLink}>Sign Up</Text>
                </View>
              </Card>
            </AnimatedView>

            {/* Security Badge */}
            <AnimatedView entering={FadeInUp.duration(600).delay(400)} style={styles.securityBadge}>
              <Ionicons name="shield-checkmark-outline" size={16} color={colors.gray[400]} />
              <Text style={styles.securityText}>Your data is encrypted and secure</Text>
            </AnimatedView>
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  logoContainer: {
    marginBottom: spacing.lg,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.xl,
    alignItems: "center",
    justifyContent: "center",
    ...colors.shadows?.lg || {},
  },
  title: {
    ...typography["3xl"],
    fontWeight: "700",
    color: colors.dark.text,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  subtitle: {
    ...typography.base,
    color: colors.dark.textSecondary,
    textAlign: "center",
  },
  formContainer: {
    width: "100%",
  },
  card: {
    padding: spacing.xl,
  },
  submitButton: {
    marginTop: spacing.md,
  },
  forgotPassword: {
    alignItems: "flex-end",
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  forgotPasswordText: {
    ...typography.sm,
    color: colors.primary[500],
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.dark.border,
  },
  dividerText: {
    ...typography.sm,
    color: colors.dark.textTertiary,
    marginHorizontal: spacing.md,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    ...typography.base,
    color: colors.dark.textSecondary,
  },
  footerLink: {
    ...typography.base,
    color: colors.primary[500],
    fontWeight: "700",
  },
  securityBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
    gap: spacing.xs,
  },
  securityText: {
    ...typography.xs,
    color: colors.dark.textTertiary,
  },
});

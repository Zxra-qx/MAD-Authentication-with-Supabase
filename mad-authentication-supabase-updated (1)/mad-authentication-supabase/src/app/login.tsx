
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";

import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import FormButton from "@/components/ui/FormButton";
import FormInput from "@/components/ui/FormInput";

// Sign-in validation schema
const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .pipe(
      z.email({
        error: "Please Enter a valid Email",
      }),
    ),

  password: z
    .string()
    .min(1, "Please enter your password"),
});

type LoginFormData = z.infer<typeof loginFormSchema>;

export default function LoginScreen() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
    mode: "onChange",

    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Sign in using Supabase
  const onSubmit = async (data: LoginFormData) => {
    setAuthError("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        setAuthError(error.message);
        return;
      }

      // AuthProvider and protected navigation handle redirects.
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again.",
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Welcome Back</Text>

        <Text style={styles.subtitle}>
          Enter your information to sign in.
        </Text>

        {/* Email */}
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="Email"
              placeholder="Enter your email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.email?.message}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
            />
          )}
        />

        {/* Password */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="Password"
              placeholder="Enter your password"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.password?.message}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
            />
          )}
        />

        {/* Show / Hide Password */}
        <FormButton
          title={showPassword ? "Hide Password" : "Show Password"}
          onPress={() => setShowPassword(!showPassword)}
        />

        {/* Authentication Error */}
        {authError !== "" && (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {authError}
          </Text>
        )}

        {/* Loading Indicator */}
        {isSubmitting && (
          <ActivityIndicator
            size="large"
            color="#ffffff"
            style={styles.loading}
          />
        )}

        {/* Sign-In Button */}
        <FormButton
          title={isSubmitting ? "Signing In..." : "Sign In"}
          onPress={handleSubmit(onSubmit)}
          disabled={!isValid || isSubmitting}
        />

        {/* Sign-Up Navigation */}
        <Text style={styles.footer}>
          Don't have an account?
        </Text>

        <FormButton
          title="Create Account"
          onPress={() => router.replace("/signup")}
          disabled={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },

  content: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 48,
    paddingBottom: 40,
  },

  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },

  subtitle: {
    color: "#aaaaaa",
    fontSize: 16,
    marginBottom: 32,
  },

  error: {
    color: "#ff6b6b",
    fontSize: 14,
    marginVertical: 12,
  },

  loading: {
    marginVertical: 16,
  },

  footer: {
    color: "#aaaaaa",
    fontSize: 14,
    textAlign: "center",
    marginTop: 24,
    marginBottom: 12,
  },
});

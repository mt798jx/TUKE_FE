import React, { useEffect, useState, useCallback } from "react";
import BackendUnavailable from "./BackendUnavailable";
import LoadingPage from "./LoadingPage";

interface BackendHealthCheckProps {
  children: React.ReactNode;
  healthCheckUrl?: string;
  pollingInterval?: number; // in milliseconds
  mockMode?:
    | "always-fail"
    | "always-success"
    | "random"
    | "disabled"; // for testing
}

export default function BackendHealthCheck({
  children,
  healthCheckUrl = "/api/health", // Default health check endpoint
  pollingInterval = 5000, // 5 seconds default
  mockMode = "always-fail", // Use 'disabled' for production
}: BackendHealthCheckProps) {
  const [isBackendAvailable, setIsBackendAvailable] = useState<
    boolean | null
  >(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkBackendHealth = useCallback(async () => {
    setIsChecking(true);

    try {
      // Mock mode for testing (remove in production or set to 'disabled')
      if (mockMode !== "disabled") {
        await new Promise((resolve) =>
          setTimeout(resolve, 1000),
        ); // Simulate delay

        if (mockMode === "always-fail") {
          throw new Error("Mock: Backend unavailable");
        } else if (mockMode === "always-success") {
          setIsBackendAvailable(true);
        } else if (mockMode === "random") {
          setIsBackendAvailable(Math.random() > 0.3); // 70% success rate
        }

        setIsChecking(false);
        return;
      }

      // Real health check with timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000); // 4 second timeout

      try {
        const response = await fetch(healthCheckUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          setIsBackendAvailable(true);
        } else {
          setIsBackendAvailable(false);
        }
      } catch (fetchError) {
        clearTimeout(timeoutId);
        throw fetchError;
      }
    } catch (error) {
      console.error("Backend health check failed:", error);
      setIsBackendAvailable(false);
    } finally {
      setIsChecking(false);
    }
  }, [healthCheckUrl, mockMode]);

  // Initial check on mount
  useEffect(() => {
    checkBackendHealth();
  }, [checkBackendHealth]);

  // Set up polling interval
  useEffect(() => {
    const interval = setInterval(() => {
      checkBackendHealth();
    }, pollingInterval);

    return () => clearInterval(interval);
  }, [checkBackendHealth, pollingInterval]);

  // Manual retry handler
  const handleRetry = () => {
    checkBackendHealth();
  };

  // Show loading page during initial check
  if (isBackendAvailable === null) {
    return (
      <LoadingPage message="Kontrolujem pripojenie k serveru..." />
    );
  }

  // Show unavailable page if backend is down
  if (!isBackendAvailable) {
    return (
      <BackendUnavailable
        onRetry={handleRetry}
        isRetrying={isChecking}
      />
    );
  }

  // Backend is available, render children (main app)
  return <>{children}</>;
}
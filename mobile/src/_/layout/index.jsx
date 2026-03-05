"use client";
import React from "react";

function MainComponent() {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");
  const [error, setError] = useState(null);

  const colorScheme = useColorScheme();

  const lightTheme = {
    primary: "#667eea",
    secondary: "#764ba2",
    background: "#ffffff",
    surface: "#f8f9fa",
    text: "#000000",
    textSecondary: "#666666",
    border: "#e0e0e0",
    error: "#f44336",
    success: "#4CAF50",
    warning: "#ff9800",
  };

  const darkTheme = {
    primary: "#667eea",
    secondary: "#764ba2",
    background: "#121212",
    surface: "#1e1e1e",
    text: "#ffffff",
    textSecondary: "#b3b3b3",
    border: "#333333",
    error: "#f44336",
    success: "#4CAF50",
    warning: "#ff9800",
  };

  const currentTheme = theme === "dark" ? darkTheme : lightTheme;

  const ThemeContext = createContext({
    theme: currentTheme,
    isDark: theme === "dark",
    toggleTheme: () => {},
  });

  const AuthContext = createContext({
    user: null,
    login: () => {},
    logout: () => {},
    loading: false,
  });

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const checkAuthStatus = useCallback(async () => {
    try {
      const response = await fetch("/api/get-subscription-status", {
        method: "POST",
      });

      if (response.ok) {
        const data = await response.json();
        setUser({
          id: data.userId,
          isOwner: data.isOwner,
          status: data.status,
          email: data.email,
        });
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setUser(null);
    }
  }, []);

  const login = useCallback(async (credentials) => {
    try {
      const response = await fetch("/api/verify-owner-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error("Login failed:", error);
      return { success: false, error: "Login failed" };
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const initializeApp = useCallback(async () => {
    try {
      await RNSplashScreen?.preventAutoHideAsync?.();

      await checkAuthStatus();

      setIsReady(true);

      await RNSplashScreen?.hideAsync?.();
    } catch (error) {
      console.error("App initialization failed:", error);
      setError("Failed to initialize app");
      setIsReady(true);
    }
  }, [checkAuthStatus]);

  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  useEffect(() => {
    if (colorScheme) {
      setTheme(colorScheme);
    }
  }, [colorScheme]);

  const handleError = useCallback((error, errorInfo) => {
    console.error("App Error:", error);
    console.error("Error Info:", errorInfo);
    setError("Something went wrong. Please restart the app.");
  }, []);

  if (!isReady) {
    return (
      <RNView
        style={{
          flex: 1,
          backgroundColor: currentTheme.primary,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <RNStatusBar
          barStyle="light-content"
          backgroundColor={currentTheme.primary}
        />
        <RNActivityIndicator size="large" color="#ffffff" />
        <RNText
          style={{
            color: "#ffffff",
            fontSize: 18,
            fontWeight: "bold",
            marginTop: 20,
          }}
        >
          AI Processor
        </RNText>
        <RNText
          style={{
            color: "rgba(255,255,255,0.8)",
            fontSize: 14,
            marginTop: 8,
          }}
        >
          Loading...
        </RNText>
      </RNView>
    );
  }

  if (error) {
    return (
      <RNView
        style={{
          flex: 1,
          backgroundColor: currentTheme.background,
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
        }}
      >
        <RNStatusBar
          barStyle={theme === "dark" ? "light-content" : "dark-content"}
          backgroundColor={currentTheme.background}
        />
        <RNText
          style={{
            fontSize: 60,
            marginBottom: 20,
          }}
        >
          ⚠️
        </RNText>
        <RNText
          style={{
            fontSize: 18,
            fontWeight: "bold",
            color: currentTheme.error,
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          Oops! Something went wrong
        </RNText>
        <RNText
          style={{
            fontSize: 14,
            color: currentTheme.textSecondary,
            textAlign: "center",
            marginBottom: 30,
            lineHeight: 20,
          }}
        >
          {error}
        </RNText>
        <RNTouchableOpacity
          onPress={() => {
            setError(null);
            initializeApp();
          }}
          style={{
            backgroundColor: currentTheme.primary,
            paddingHorizontal: 30,
            paddingVertical: 15,
            borderRadius: 25,
          }}
        >
          <RNText
            style={{
              color: "#ffffff",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            Try Again
          </RNText>
        </RNTouchableOpacity>
      </RNView>
    );
  }

  return <></>;
}

export default MainComponent;
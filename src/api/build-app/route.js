function handler() {
  const appConfig = {
    expo: {
      name: "AI Processor",
      slug: "ai-processor-mobile",
      version: "1.0.0",
      orientation: "portrait",
      icon: "./assets/icon.png",
      userInterfaceStyle: "light",
      splash: {
        image: "./assets/splash.png",
        resizeMode: "contain",
        backgroundColor: "#ffffff",
      },
      assetBundlePatterns: ["**/*"],
      ios: {
        supportsTablet: true,
        bundleIdentifier: "com.aiprocessor.mobile",
      },
      android: {
        adaptiveIcon: {
          foregroundImage: "./assets/adaptive-icon.png",
          backgroundColor: "#ffffff",
        },
        package: "com.aiprocessor.mobile",
        versionCode: 1,
        permissions: [
          "CAMERA",
          "RECORD_AUDIO",
          "READ_EXTERNAL_STORAGE",
          "WRITE_EXTERNAL_STORAGE",
        ],
      },
      web: {
        favicon: "./assets/favicon.png",
      },
      extra: {
        eas: {
          projectId: "your-project-id-here",
        },
      },
    },
  };

  const easConfig = {
    cli: {
      version: ">= 5.9.0",
    },
    build: {
      development: {
        developmentClient: true,
        distribution: "internal",
      },
      preview: {
        distribution: "internal",
        android: {
          buildType: "apk",
        },
      },
      production: {
        android: {
          buildType: "aab",
        },
      },
    },
    submit: {
      production: {
        android: {
          serviceAccountKeyPath: "./google-service-account.json",
          track: "internal",
        },
      },
    },
  };

  const buildSteps = [
    {
      step: 1,
      title: "Setup Development Environment",
      description:
        "Install required tools and configure your development environment",
      commands: [
        "npm install -g @expo/cli",
        "npm install -g eas-cli",
        "expo login",
        "eas login",
      ],
      notes: "Make sure you have Node.js 16+ installed",
    },
    {
      step: 2,
      title: "Initialize Project",
      description: "Create and configure your Expo project",
      commands: [
        "npx create-expo-app AIProcessorMobile",
        "cd AIProcessorMobile",
        "eas init",
      ],
      files: {
        "app.json": appConfig,
        "eas.json": easConfig,
      },
    },
    {
      step: 3,
      title: "Prepare Assets",
      description: "Create required app icons and splash screens",
      requirements: [
        "Icon: 1024x1024 PNG (./assets/icon.png)",
        "Adaptive Icon: 1024x1024 PNG (./assets/adaptive-icon.png)",
        "Splash Screen: 1284x2778 PNG (./assets/splash.png)",
        "Favicon: 48x48 PNG (./assets/favicon.png)",
      ],
      tools: "Use https://www.appicon.co/ for generating all required sizes",
    },
    {
      step: 4,
      title: "Configure Google Play Console",
      description: "Set up your Google Play Console account and app listing",
      tasks: [
        "Create Google Play Console account ($25 one-time fee)",
        "Create new app in Play Console",
        "Complete app information (name, description, category)",
        "Upload screenshots and promotional graphics",
        "Set content rating and target audience",
        "Complete privacy policy and data safety forms",
      ],
    },
    {
      step: 5,
      title: "Setup Service Account",
      description: "Create service account for automated publishing",
      tasks: [
        "Go to Google Cloud Console",
        "Create new project or select existing",
        "Enable Google Play Developer API",
        "Create service account with Play Developer Admin role",
        "Download JSON key file as 'google-service-account.json'",
        "Add service account email to Play Console users",
      ],
    },
    {
      step: 6,
      title: "Build Production APK/AAB",
      description: "Create production build for Play Store",
      commands: ["eas build --platform android --profile production"],
      notes:
        "This will create an Android App Bundle (.aab) file optimized for Play Store",
    },
    {
      step: 7,
      title: "Test Your Build",
      description: "Test the production build before submission",
      commands: [
        "eas build --platform android --profile preview",
        "eas device:create",
      ],
      notes: "Install the APK on physical devices for testing",
    },
    {
      step: 8,
      title: "Submit to Play Store",
      description: "Upload and submit your app for review",
      options: [
        {
          method: "Automated (Recommended)",
          commands: ["eas submit --platform android --profile production"],
          notes: "Uses service account for automatic submission",
        },
        {
          method: "Manual",
          steps: [
            "Download .aab file from EAS Build dashboard",
            "Upload to Play Console manually",
            "Complete app bundle information",
            "Submit for review",
          ],
        },
      ],
    },
  ];

  const publishingChecklist = [
    {
      category: "App Store Listing",
      items: [
        "App title (30 characters max)",
        "Short description (80 characters max)",
        "Full description (4000 characters max)",
        "App icon (512x512 PNG)",
        "Feature graphic (1024x500 JPG/PNG)",
        "Screenshots (2-8 images, phone and tablet)",
        "App category selection",
        "Content rating questionnaire",
        "Privacy policy URL",
        "Data safety information",
      ],
    },
    {
      category: "Technical Requirements",
      items: [
        "Target API level 33+ (Android 13)",
        "64-bit architecture support",
        "App signing configured",
        "Permissions properly declared",
        "Content rating completed",
        "Data safety form filled",
        "Testing on multiple devices",
      ],
    },
    {
      category: "Legal & Compliance",
      items: [
        "Privacy policy published",
        "Terms of service (if applicable)",
        "COPPA compliance (if targeting children)",
        "GDPR compliance (if serving EU users)",
        "Content guidelines compliance",
        "Intellectual property rights cleared",
      ],
    },
  ];

  const troubleshooting = [
    {
      issue: "Build fails with dependency errors",
      solution:
        "Update all dependencies to latest versions and clear node_modules",
      commands: [
        "rm -rf node_modules",
        "npm install",
        "npx expo install --fix",
      ],
    },
    {
      issue: "App rejected for policy violations",
      solution: "Review Play Console policy center and update app accordingly",
      commonIssues: [
        "Missing privacy policy",
        "Inadequate data safety information",
        "Inappropriate content rating",
        "Missing required permissions justification",
      ],
    },
    {
      issue: "Upload fails with authentication error",
      solution: "Verify service account setup and permissions",
      steps: [
        "Check service account has Play Developer Admin role",
        "Verify JSON key file is correct",
        "Ensure service account is added to Play Console users",
      ],
    },
  ];

  const timeline = {
    development: "1-2 weeks",
    testing: "3-5 days",
    playStoreReview: "1-3 days (after approval)",
    totalEstimate: "2-3 weeks from start to publish",
  };

  return {
    success: true,
    configuration: {
      appConfig,
      easConfig,
    },
    buildSteps,
    publishingChecklist,
    troubleshooting,
    timeline,
    tips: [
      "Start with internal testing track before going to production",
      "Use staged rollouts (5%, 10%, 50%, 100%) for safer deployments",
      "Monitor crash reports and user feedback closely after launch",
      "Keep your app updated with latest security patches",
      "Respond to user reviews promptly and professionally",
    ],
    resources: [
      {
        name: "Google Play Console",
        url: "https://play.google.com/console",
      },
      {
        name: "Expo Application Services (EAS)",
        url: "https://docs.expo.dev/eas/",
      },
      {
        name: "Android App Bundle Guide",
        url: "https://developer.android.com/guide/app-bundle",
      },
      {
        name: "Play Store Policy Center",
        url: "https://support.google.com/googleplay/android-developer/topic/9877467",
      },
    ],
  };
}
export async function POST(request) {
  return handler(await request.json());
}
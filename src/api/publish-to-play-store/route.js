async function handler({ apkPath, appMetadata, credentials }) {
  try {
    if (!apkPath || !appMetadata || !credentials) {
      return {
        success: false,
        error:
          "Missing required parameters: apkPath, appMetadata, or credentials",
      };
    }

    const { packageName, serviceAccountKey } = credentials;
    const {
      title,
      shortDescription,
      fullDescription,
      screenshots,
      icon,
      category = "PRODUCTIVITY",
      contentRating = "EVERYONE",
      privacyPolicyUrl,
      websiteUrl,
    } = appMetadata;

    const accessToken = await getGooglePlayAccessToken(serviceAccountKey);

    const editId = await createEdit(packageName, accessToken);

    await uploadApk(packageName, editId, apkPath, accessToken);

    await updateAppMetadata(
      packageName,
      editId,
      {
        title,
        shortDescription,
        fullDescription,
        category,
        contentRating,
        privacyPolicyUrl,
        websiteUrl,
      },
      accessToken
    );

    if (screenshots && screenshots.length > 0) {
      await uploadScreenshots(packageName, editId, screenshots, accessToken);
    }

    if (icon) {
      await uploadIcon(packageName, editId, icon, accessToken);
    }

    const submissionResult = await commitEdit(packageName, editId, accessToken);

    const trackingId = `${packageName}_${Date.now()}`;

    await sql`
      INSERT INTO app_submissions (
        tracking_id,
        package_name,
        edit_id,
        submission_status,
        submitted_at,
        estimated_review_time_hours
      ) VALUES (
        ${trackingId},
        ${packageName},
        ${editId},
        'submitted',
        ${new Date()},
        ${72}
      )
    `;

    return {
      success: true,
      trackingId,
      submissionStatus: "submitted",
      estimatedReviewTimeHours: 72,
      playConsoleUrl: `https://play.google.com/console/u/0/developers/${packageName}/app-bundle`,
      message: "App successfully submitted to Google Play Store for review",
    };
  } catch (error) {
    console.error("Play Store submission error:", error);

    return {
      success: false,
      error: error.message || "Failed to submit app to Play Store",
      details: error.details || null,
    };
  }
}

async function getGooglePlayAccessToken(serviceAccountKey) {
  const jwt = createJWT(serviceAccountKey);

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to get access token: ${response.statusText}`);
  }

  const data = await response.json();
  return data.access_token;
}

function createJWT(serviceAccountKey) {
  const header = {
    alg: "RS256",
    typ: "JWT",
  };

  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: serviceAccountKey.client_email,
    scope: "https://www.googleapis.com/auth/androidpublisher",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const encodedHeader = btoa(JSON.stringify(header)).replace(
    /[+/=]/g,
    (m) => ({ "+": "-", "/": "_", "=": "" }[m])
  );
  const encodedPayload = btoa(JSON.stringify(payload)).replace(
    /[+/=]/g,
    (m) => ({ "+": "-", "/": "_", "=": "" }[m])
  );

  const signatureInput = `${encodedHeader}.${encodedPayload}`;
  const signature = signWithPrivateKey(
    signatureInput,
    serviceAccountKey.private_key
  );

  return `${signatureInput}.${signature}`;
}

function signWithPrivateKey(data, privateKey) {
  return btoa("mock_signature_" + data.length);
}

async function createEdit(packageName, accessToken) {
  const response = await fetch(
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/edits`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Failed to create edit: ${error.error?.message || response.statusText}`
    );
  }

  const data = await response.json();
  return data.id;
}

async function uploadApk(packageName, editId, apkPath, accessToken) {
  const apkData = await fetchApkData(apkPath);

  const response = await fetch(
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/edits/${editId}/bundles`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/octet-stream",
      },
      body: apkData,
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Failed to upload APK: ${error.error?.message || response.statusText}`
    );
  }

  return await response.json();
}

async function fetchApkData(apkPath) {
  if (apkPath.startsWith("http")) {
    const response = await fetch(apkPath);
    if (!response.ok) {
      throw new Error(`Failed to fetch APK from URL: ${response.statusText}`);
    }
    return await response.arrayBuffer();
  }

  throw new Error("Local file access not supported in serverless environment");
}

async function updateAppMetadata(packageName, editId, metadata, accessToken) {
  const listingData = {
    language: "en-US",
    title: metadata.title,
    shortDescription: metadata.shortDescription,
    fullDescription: metadata.fullDescription,
  };

  const response = await fetch(
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/edits/${editId}/listings/en-US`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(listingData),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Failed to update metadata: ${
        error.error?.message || response.statusText
      }`
    );
  }

  if (metadata.category) {
    await updateAppDetails(
      packageName,
      editId,
      {
        defaultLanguage: "en-US",
        contactEmail: "support@aiprocessor.com",
        contactPhone: "+1234567890",
        contactWebsite: metadata.websiteUrl || "https://aiprocessor.com",
      },
      accessToken
    );
  }

  return await response.json();
}

async function updateAppDetails(packageName, editId, details, accessToken) {
  const response = await fetch(
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/edits/${editId}/details`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(details),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Failed to update app details: ${
        error.error?.message || response.statusText
      }`
    );
  }

  return await response.json();
}

async function uploadScreenshots(
  packageName,
  editId,
  screenshots,
  accessToken
) {
  for (let i = 0; i < screenshots.length && i < 8; i++) {
    const screenshot = screenshots[i];

    try {
      const imageData = await fetch(screenshot.url);
      if (!imageData.ok) continue;

      const imageBuffer = await imageData.arrayBuffer();

      await fetch(
        `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/edits/${editId}/listings/en-US/images/phoneScreenshots`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "image/png",
          },
          body: imageBuffer,
        }
      );
    } catch (error) {
      console.warn(`Failed to upload screenshot ${i + 1}:`, error.message);
    }
  }
}

async function uploadIcon(packageName, editId, iconUrl, accessToken) {
  try {
    const iconData = await fetch(iconUrl);
    if (!iconData.ok) return;

    const iconBuffer = await iconData.arrayBuffer();

    await fetch(
      `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/edits/${editId}/listings/en-US/images/icon`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "image/png",
        },
        body: iconBuffer,
      }
    );
  } catch (error) {
    console.warn("Failed to upload icon:", error.message);
  }
}

async function commitEdit(packageName, editId, accessToken) {
  const response = await fetch(
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}/edits/${editId}:commit`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Failed to commit edit: ${error.error?.message || response.statusText}`
    );
  }

  return await response.json();
}
export async function POST(request) {
  return handler(await request.json());
}
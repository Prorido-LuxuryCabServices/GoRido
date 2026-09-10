/**
 * Environment Variable Validator for GoRido Server
 * Validates critical environment variables on startup and warns if optional keys are missing.
 */
export const validateEnv = () => {
    const critical = ["JWT_SECRET", "MONGODB_URI"];
    const optional = [
        "RAZORPAY_KEY_ID",
        "RAZORPAY_KEY_SECRET",
        "GEMINI_API_KEY",
        "SMTP_USER",
        "SMTP_PASS",
        "IMAGEKIT_PUBLIC_KEY",
        "IMAGEKIT_PRIVATE_KEY",
        "IMAGEKIT_URL_ENDPOINT"
    ];

    const missingCritical = critical.filter(key => !process.env[key]);
    if (missingCritical.length > 0) {
        console.error("\x1b[31m[CRITICAL ERROR] Missing required environment variables:\x1b[0m", missingCritical.join(", "));
        console.error("\x1b[31mServer cannot safely start without these variables configured in .env\x1b[0m");
    }

    const missingOptional = optional.filter(key => !process.env[key]);
    if (missingOptional.length > 0) {
        console.warn("\x1b[33m[NOTICE] Some optional integration keys are not set in .env:\x1b[0m", missingOptional.join(", "));
        console.warn("\x1b[33mFalling back to simulation/test mode for unconfigured third-party services.\x1b[0m");
    } else {
        console.log("\x1b[32m[OK] All external third-party integration keys configured.\x1b[0m");
    }
};

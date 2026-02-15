module.exports = {
    httpAdminRoot: "/",
    httpNodeRoot: "/",
    userDir: "./",
    flowFile: "flows.json",
    credentialSecret: process.env.NODE_RED_CREDENTIAL_SECRET || "your-32-char-random-string",
    uiPort: process.env.PORT || 1880,
    // First time: no password. Set it from UI after deploy (recommended)
};

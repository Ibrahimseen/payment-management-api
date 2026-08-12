const apiKeyAuth = (req, res, next) => {
  if (process.env.API_KEY_AUTH_ENABLED !== "true") {
    return next();
  }

  const apiKey = req.headers["x-api-key"];

  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: "API key is required",
    });
  }

  if (apiKey !== process.env.API_KEY) {
    return res.status(403).json({
      success: false,
      message: "Invalid API key",
    });
  }

  next();
};

export default apiKeyAuth;
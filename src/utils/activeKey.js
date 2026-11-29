const getActiveKeys = (normalizedPath) => {
  if (normalizedPath === "/profile") {
    return ["profile"];
  }

  if (
    normalizedPath === "/organizers" ||
    normalizedPath.startsWith("/organizers/")
  ) {
    return ["organizers"];
  }
  if (normalizedPath.includes("/setting")) {
    return ["setting"];
  }
  if (normalizedPath.includes("/privacy-policy")) {
    return ["privacy-policy"];
  }
  if (normalizedPath.includes("/add-feedback")) {
    return ["add-feedback"];
  }
  if (normalizedPath.includes("/show-feedback")) {
    return ["show-feedback"];
  }
  if (normalizedPath.includes("/terms-and-condition")) {
    return ["terms-and-condition"];
  }

  return [normalizedPath.split("/").pop()]; // Default fallback
};

export default getActiveKeys;

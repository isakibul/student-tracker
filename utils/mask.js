const maskEmail = (email) => {
  if (typeof email !== "string" || !email.includes("@")) {
    return "***";
  }
  const [local, domain] = email.split("@");
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
};

module.exports = { maskEmail };

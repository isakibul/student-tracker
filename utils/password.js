const checkPasswordStrength = (password) => {
  if (typeof password !== "string") {
    return { valid: false, score: 0, feedback: ["Password must be a string"] };
  }

  const feedback = [];
  let score = 0;

  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push("Password must be at least 8 characters long");
  }

  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push("Password must include a lowercase letter");
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push("Password must include an uppercase letter");
  }

  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push("Password must include a number");
  }

  return {
    valid: feedback.length === 0,
    score,
    feedback,
  };
};

module.exports = { checkPasswordStrength };

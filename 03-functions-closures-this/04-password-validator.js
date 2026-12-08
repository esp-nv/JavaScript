function solve(password) {
  const hasValidLength = (pass) => pass.length >= 6 && pass.length <= 10;

  const isAlphanumeric = (pass) => {
    for (const char of pass) {
      const code = char.charCodeAt(0);
      const isDigit = code >= 48 && code <= 57;
      const isUpper = code >= 65 && code <= 90;
      const isLower = code >= 97 && code <= 122;

      if (!isDigit && !isUpper && !isLower) {
        return false;
      }
    }
    return true;
  };

  const hasAtLeastTwoDigits = (pass) => {
    let digitCount = 0;
    for (const char of pass) {
      const code = char.charCodeAt(0);
      if (code >= 48 && code <= 57) {
        digitCount++;
      }
    }
    return digitCount >= 2;
  };

  let isValid = true;

  if (!hasValidLength(password)) {
    console.log("Password must be between 6 and 10 characters");
    isValid = false;
  }

  if (!isAlphanumeric(password)) {
    console.log("Password must consist only of letters and digits");
    isValid = false;
  }

  if (!hasAtLeastTwoDigits(password)) {
    console.log("Password must have at least 2 digits");
    isValid = false;
  }

  if (isValid) {
    console.log("Password is valid");
  }
}

// Примерни извиквания:
solve("logIn");
solve("MyPass123");
solve("Pa$s$s");

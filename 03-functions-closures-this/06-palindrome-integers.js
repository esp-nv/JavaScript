function solve(numbers) {
  const isPalindrome = (num) => {
    const str = String(num);
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
      if (str[left] !== str[right]) {
        return false;
      }
      left++;
      right--;
    }

    return true;
  };

  for (const num of numbers) {
    console.log(isPalindrome(num));
  }
}

// Примерни извиквания:
solve([123, 323, 421, 121]);
solve([32, 2, 232, 1010]);

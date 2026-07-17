// utils/base62.js
const BASE62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Encode a positive integer to a Base62 string.
 * @param {number} num - Integer >= 0
 * @returns {string} Base62 representation ("0" for 0)
 */
function encodeBase62(num) {
  if (num === 0) return "0";
  let str = "";
  while (num > 0) {
    const rem = num % 62;
    str = BASE62[rem] + str;
    num = Math.floor(num / 62);
  }
  return str;
}

module.exports = { encodeBase62 };

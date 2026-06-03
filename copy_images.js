const fs = require('fs');
const path = require('path');

const src_women = "C:\\Users\\DELL\\.gemini\\antigravity-ide\\brain\\fedb9b6b-17ac-4b37-8eb7-d8f404f3315b\\women_loan_1780389385427.png";
const dst_women = "d:\\sabrimala\\frontend\\public\\images\\women_loan.png";

const src_gold = "C:\\Users\\DELL\\.gemini\\antigravity-ide\\brain\\fedb9b6b-17ac-4b37-8eb7-d8f404f3315b\\gold_loan_1780389401307.png";
const dst_gold = "d:\\sabrimala\\frontend\\public\\images\\gold_loan.png";

try {
  fs.copyFileSync(src_women, dst_women);
  console.log("Successfully copied women_loan.png");
} catch (e) {
  console.error("Failed to copy women_loan.png:", e.message);
}

try {
  fs.copyFileSync(src_gold, dst_gold);
  console.log("Successfully copied gold_loan.png");
} catch (e) {
  console.error("Failed to copy gold_loan.png:", e.message);
}

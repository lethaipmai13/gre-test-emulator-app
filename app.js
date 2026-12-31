const SECTION_BLUEPRINTS = [
  { id: "verbal1", title: "Verbal Reasoning Section 1", label: "Verbal 1", minutes: 18, count: 12 },
  { id: "quant1", title: "Quantitative Reasoning Section 1", label: "Quant 1", minutes: 21, count: 12 },
  { id: "verbal2", title: "Verbal Reasoning Section 2", label: "Verbal 2", minutes: 23, count: 15 },
  { id: "quant2", title: "Quantitative Reasoning Section 2", label: "Quant 2", minutes: 26, count: 15 }
];

// Small constructors that produce the question objects the page renders.
function qc(difficulty, topic, prompt, quantityA, quantityB, answer, hint, explanation) {
  return { type: "single", subtype: "Quantitative Comparison", difficulty, topic, directions: "Compare Quantity A and Quantity B, then select one answer.", prompt, quantityA, quantityB, choices: ["A. Quantity A is greater.", "B. Quantity B is greater.", "C. The two quantities are equal.", "D. The relationship cannot be determined from the information given."], answer, hint, explanation };
}
function single(difficulty, topic, prompt, choices, answer, hint, explanation, extra) {
  return { type: "single", subtype: extra ? "Data Interpretation" : "Multiple Choice", difficulty, topic, directions: "Select one answer choice.", prompt, choices, answer, hint, explanation, ...extra };
}
function multi(difficulty, topic, prompt, choices, answer, hint, explanation, extra) {
  return { type: "multiple", subtype: extra ? "Data Interpretation, Select One or More" : "Multiple Choice, Select One or More", difficulty, topic, directions: "Select all the answer choices that apply.", prompt, choices, answer, hint, explanation, ...extra };
}
function numeric(difficulty, topic, prompt, answer, hint, explanation) {
  return { type: "numeric", subtype: "Numeric Entry", difficulty, topic, directions: "Enter the exact value.", prompt, answer, hint, explanation };
}
// tc: one blank takes five choices and a string answer. Two or three blanks take a list of three-choice columns and a list of answers.
function tc(difficulty, prompt, choices, answer, hint, explanation) {
  const base = { subtype: "Text Completion", difficulty, topic: "Text completion", prompt, hint, explanation, answer, shuffle: true };
  if (Array.isArray(answer)) return { ...base, type: "blanks", blanks: choices, directions: "Select one entry for each blank. All blanks must be correct to earn credit." };
  return { ...base, type: "single", choices, directions: "Select the choice that best completes the sentence." };
}
function se(difficulty, prompt, choices, answer, hint, explanation) {
  return { type: "multiple", subtype: "Sentence Equivalence", difficulty, topic: "Sentence equivalence", maxSelections: 2, shuffle: true, directions: "Select exactly two choices that complete the sentence and produce sentences alike in meaning.", prompt, choices, answer, hint, explanation };
}
// rc: attaches one passage to each of its questions. A list answer makes a select-all question.
function rc(passage, items) {
  return items.map(([difficulty, prompt, choices, answer, hint, explanation]) => {
    const many = Array.isArray(answer);
    return { type: many ? "multiple" : "single", subtype: many ? "Reading Comprehension, Select One or More" : "Reading Comprehension", difficulty, topic: "Reading comprehension", shuffle: true, directions: many ? "Select all choices that apply based on the passage." : "Answer the question based on the passage.", passage, prompt, choices, answer, hint, explanation };
  });
}

// Quantitative questions for the four tests.
// qc(difficulty, topic, stem, A, B, answer, hint, explanation)
const EQ = "Compare the two quantities.";
const salesTable = { caption: "Units sold by a bookstore, by format and quarter", headers: ["Format", "Q1", "Q2", "Q3", "Q4"], rows: [["Print", 420, 360, 300, 480], ["E-book", 150, 180, 240, 230], ["Audiobook", 30, 60, 60, 90]] };
const museumGraph = { type: "bar", caption: "Museum visitors by month (thousands)", bars: [["Jan", 24], ["Feb", 18], ["Mar", 30], ["Apr", 36], ["May", 45], ["Jun", 27]].map(([label, value]) => ({ label, value })) };
const commuteTable = { caption: "Survey of 400 commuters, by one-way distance and mode of travel", headers: ["Distance", "Car", "Transit", "Bicycle"], rows: [["Under 5 miles", 40, 60, 50], ["5 to 15 miles", 90, 70, 10], ["Over 15 miles", 60, 20, 0]] };
const subsGraph = { type: "line", caption: "Subscribers at year end (thousands)", points: [["2019", 40], ["2020", 50], ["2021", 60], ["2022", 54], ["2023", 72], ["2024", 90]].map(([label, value]) => ({ label, value })) };

const quantTests = [
  { q1: [
    qc("Easy", "Arithmetic", EQ, "35% of 80", "80% of 35", "C", "Write each percent as a product over 100.", "a% of b equals b% of a, because both are ab/100. Each quantity is 28."),
    single("Medium", "Word problems", "Pump A fills an empty tank in 6 hours. Drain B empties a full tank in 10 hours. Both are opened when the tank is empty, and after 5 hours the drain is closed. How many hours after the start is the tank full?", ["7", "8", "9", "10", "12"], "9", "Find the net rate for the first 5 hours, then the time left at the pump's rate alone.", "The net rate is 1/6 − 1/10 = 1/15 tank per hour. After 5 hours the tank is 1/3 full. The remaining 2/3 at 1/6 per hour takes 4 hours, for a total of 9."),
    qc("Medium", "Inequality", "−1 < x < 0", "x³", "x⁵", "B", "Try x = −1/2 and compare how far each power is from 0.", "Raising a number between −1 and 0 to a higher odd power moves it closer to 0. For x = −1/2, x³ = −0.125 and x⁵ = −0.03125, so x⁵ is greater. In general x⁵ − x³ = x³(x² − 1), a product of two negatives."),
    numeric("Easy", "Ratio and proportion", "The ratio of cats to dogs in a shelter was 5 to 3. After 6 cats were adopted and 6 dogs arrived, the numbers of cats and dogs were equal. How many cats and dogs in total were in the shelter originally?", "48", "Let the original numbers be 5k and 3k.", "5k − 6 = 3k + 6 gives k = 6. The original total was 8k = 48."),
    multi("Medium", "Number properties", "If n is a positive integer and n² is divisible by 72, which of the following must be divisors of n?", ["6", "8", "9", "12", "18", "24"], ["6", "12"], "Factor 72 and ask what the smallest possible n is.", "72 = 2³ × 3². The exponents in n² are even, so n² must contain at least 2⁴ × 3², which means n is a multiple of 2² × 3 = 12. Since n can be 12 itself, only divisors of 12 are guaranteed. These are 6 and 12."),
    qc("Medium", "Geometry", "The perimeter of a square is equal to the circumference of a circle.", "Area of the square", "Area of the circle", "B", "Call the common length P and write each area in terms of P.", "The square has area P²/16. The circle has area P²/(4π). Since 4π is about 12.6, which is less than 16, the circle's area is greater."),
    single("Easy", "Algebra", "If 3(2x − 5) = 4x + 9, what is the value of x² − x?", ["12", "108", "120", "132", "156"], "132", "Solve for x first.", "6x − 15 = 4x + 9 gives x = 12. Then x² − x = 144 − 12 = 132."),
    numeric("Medium", "Word problems", "The price of a jacket was raised by 25 percent and then reduced by 20 percent. After a 10 percent tax was added to the reduced price, the total cost was $66. What was the original price of the jacket, in dollars?", "60", "Multiply the percent factors together before solving.", "1.25 × 0.80 = 1, so the reduced price equals the original price. Then 1.10 × original = 66, and the original price is $60."),
    qc("Medium", "Word problems", "Tara's present age is 3 times Ben's age 4 years ago. The sum of their present ages is 28.", "Tara's present age", "17", "A", "Write T = 3(B − 4) and T + B = 28.", "3(B − 4) + B = 28 gives 4B = 40, so B = 10 and T = 18. Quantity A is greater."),
    multi("Medium", "Inequality", "If x is an integer and |2x − 3| ≤ 7, which of the following could be the value of x²?", ["0", "8", "9", "25", "36", "49"], ["0", "9", "25"], "Solve the inequality to find the range of x.", "−7 ≤ 2x − 3 ≤ 7 gives −2 ≤ x ≤ 5. The possible squares are 0, 1, 4, 9, 16 and 25. Of the choices, 0, 9 and 25 work."),
    single("Medium", "Statistics", "The average (arithmetic mean) of 7 numbers is 15. When two of the numbers are removed, the average of the remaining 5 numbers is 12. What is the average of the two numbers removed?", ["18", "20.5", "22.5", "24", "45"], "22.5", "Work with sums instead of averages.", "The sums are 7 × 15 = 105 and 5 × 12 = 60. The two removed numbers total 45, so their average is 22.5."),
    numeric("Medium", "Geometry", "A right triangle has a hypotenuse of length 25 and a leg of length 15. What is the length of the altitude drawn to the hypotenuse?", "12", "Write the area in two different ways.", "The other leg is 20. The area is (15 × 20)/2 = 150, and it also equals (25 × h)/2. So h = 12.")
  ], q2: [
    qc("Medium", "Probability", "A fair six-sided die is rolled twice.", "The probability that the sum of the rolls is 7", "The probability that both rolls show the same number", "C", "Count outcomes out of 36 for each event.", "Six ordered pairs sum to 7 and six ordered pairs match. Both probabilities are 6/36 = 1/6."),
    single("Medium", "Algebra", "The function f(x) = x² − 6x + k has a minimum value of −4. What is f(7)?", ["0", "5", "12", "16", "21"], "12", "Find where the minimum occurs, then solve for k.", "The minimum occurs at x = 3, where f(3) = 9 − 18 + k = k − 9. Setting this to −4 gives k = 5. Then f(7) = 49 − 42 + 5 = 12."),
    qc("Medium", "Statistics", "A list consists of the numbers 4, 7, 7, 10, 12 and x, where x > 12.", "The average (arithmetic mean) of the list", "The median of the list", "A", "The median does not depend on x. Find the lower bound for the mean.", "The median is (7 + 10)/2 = 8.5. The mean is (40 + x)/6, which is greater than 52/6, or about 8.67. The mean is always greater."),
    numeric("Hard", "Word problems", "A tank holds 40 liters of a solution that is 30 percent acid by volume. Some of the solution is removed and replaced with an equal volume of water, giving a solution that is 18 percent acid. How many liters were removed?", "16", "Track only the acid.", "The final amount of acid is 0.18 × 40 = 7.2 liters. After x liters are removed, the acid left is 0.30(40 − x). Setting 0.30(40 − x) = 7.2 gives 40 − x = 24, so x = 16."),
    qc("Hard", "Number properties", "p and q are different prime numbers.", "The number of positive divisors of p²q", "The number of positive divisors of p⁵", "C", "Add 1 to each exponent and multiply.", "p²q has (2 + 1)(1 + 1) = 6 divisors. p⁵ has 5 + 1 = 6 divisors."),
    multi("Medium", "Coordinate geometry", "Line m passes through the points (−2, 7) and (4, −5). Which of the following points lie on line m?", ["(−4, 11)", "(0, 3)", "(1, 1)", "(2, 1)", "(3, −2)", "(5, −7)"], ["(−4, 11)", "(0, 3)", "(1, 1)", "(5, −7)"], "Find the slope and then the full equation.", "The slope is −12/6 = −2, so the line is y = −2x + 3. Substituting each x-value gives 11, 3, 1, −1, −3 and −7. The points (2, 1) and (3, −2) fail."),
    single("Hard", "Geometry", "A chord of length 6√3 is drawn in a circle of radius 6. What is the area of the smaller region bounded by the chord and the circle?", ["6π − 9√3", "12π − 18√3", "12π − 9√3", "12π", "24π − 9√3"], "12π − 9√3", "Find the central angle, then subtract a triangle from a sector.", "Half the chord is 3√3, so the sine of half the central angle is √3/2 and the central angle is 120°. The sector has area (1/3)(36π) = 12π. The triangle has base 6√3 and height 3, so its area is 9√3. The region has area 12π − 9√3."),
    single("Easy", "Data interpretation", "By what percent did the number of audiobooks sold increase from Q1 to Q4?", ["60%", "67%", "90%", "200%", "300%"], "200%", "Divide the change by the starting value.", "The increase is 90 − 30 = 60, and 60/30 = 200%. The Q4 figure is 300% of the Q1 figure, which is a different statement.", { dataTable: salesTable }),
    single("Medium", "Data interpretation", "E-books accounted for approximately what percent of all units sold during the four quarters?", ["27%", "29%", "31%", "33%", "35%"], "31%", "Add the full table, not just one quarter.", "E-books total 150 + 180 + 240 + 230 = 800. All units total 600 + 600 + 600 + 800 = 2,600. Then 800/2,600 is about 30.8%.", { dataTable: salesTable }),
    multi("Medium", "Data interpretation", "Which of the following statements are true?", ["Print accounted for more than half of the units sold in every quarter.", "In Q2, the ratio of print units to e-book units was 2 to 1.", "Total units sold increased by more than 30 percent from Q3 to Q4."], ["In Q2, the ratio of print units to e-book units was 2 to 1.", "Total units sold increased by more than 30 percent from Q3 to Q4."], "Check the word 'every' against Q3.", "In Q3 print was 300 of 600, which is exactly half, so the first statement fails. In Q2 the ratio is 360 to 180, or 2 to 1. Totals rose from 600 to 800, an increase of about 33%.", { dataTable: salesTable }),
    qc("Hard", "Inequality", "x > 0, y > 0 and xy = 36", "x + y", "12", "D", "Test x = y, then test a very uneven pair.", "If x = y = 6, the sum is 12 and the quantities are equal. If x = 1 and y = 36, the sum is 37 and Quantity A is greater. The relationship cannot be determined."),
    numeric("Medium", "Equations", "If x + y = 11 and xy = 24, what is the value of x² + y²?", "73", "Expand (x + y)².", "x² + y² = (x + y)² − 2xy = 121 − 48 = 73."),
    multi("Hard", "Arithmetic", "Which of the following are factors of 3¹⁰ − 3⁸?", ["12", "16", "24", "48", "72", "108"], ["12", "24", "72", "108"], "Factor out 3⁸ first.", "3¹⁰ − 3⁸ = 3⁸(9 − 1) = 2³ × 3⁸. A factor can contain at most three 2s. Both 16 = 2⁴ and 48 = 2⁴ × 3 contain four, so they fail. The other four divide it."),
    qc("Medium", "Geometry", "In triangle PQR, PQ = 7, QR = 10, and the length of PR is an integer.", "The greatest possible perimeter of triangle PQR", "32", "A", "Use the triangle inequality to bound PR.", "PR must be less than 17, so the greatest integer value is 16. The greatest perimeter is 7 + 10 + 16 = 33."),
    numeric("Hard", "Permutations and combinations", "A committee of 4 people is to be chosen from 5 engineers and 4 chemists. How many different committees include at least 2 chemists?", "81", "Add the cases of exactly 2, 3 and 4 chemists.", "Two chemists: 6 × 10 = 60. Three chemists: 4 × 5 = 20. Four chemists: 1. The total is 81.")
  ] },
  { q1: [
    qc("Easy", "Arithmetic", EQ, "3/4 ÷ 5/8", "1.25", "B", "Multiply by the reciprocal.", "3/4 × 8/5 = 24/20 = 1.2, which is less than 1.25."),
    single("Easy", "Statistics", "Mei's average (arithmetic mean) score on 5 tests is 84. What score does she need on a sixth test to raise her average to exactly 86?", ["92", "94", "96", "98", "100"], "96", "Compare the total needed with the total so far.", "She needs 6 × 86 = 516 points and has 5 × 84 = 420. The difference is 96."),
    qc("Medium", "Word problems", "A driver travels 120 miles at 40 miles per hour and returns by the same route at 60 miles per hour.", "50 miles per hour", "The driver's average speed for the round trip", "A", "Average speed is total distance divided by total time.", "The trip takes 3 + 2 = 5 hours for 240 miles, an average of 48 miles per hour. More time is spent at the slower speed, so the average is below 50."),
    multi("Medium", "Statistics", "A data set has a mean of 50 and a standard deviation of 8. Which of the following values are no more than 1.5 standard deviations from the mean?", ["36", "38", "44", "57", "62", "63"], ["38", "44", "57", "62"], "Compute 1.5 × 8 first.", "1.5 × 8 = 12, so the interval runs from 38 to 62, with both endpoints included."),
    numeric("Medium", "Arithmetic", "What is the value of 1 / (1 + 1/(2 + 1/3))? Enter a fraction or a decimal.", "0.7", "Start with the innermost fraction.", "2 + 1/3 = 7/3, and its reciprocal is 3/7. Then 1 + 3/7 = 10/7, and its reciprocal is 7/10."),
    qc("Hard", "Inequality", "a < b < c and abc < 0", "a", "bc", "B", "What does the product tell you about the smallest number?", "A negative product means one or three of the numbers are negative, so the smallest number a is negative. Then bc = abc/a is a negative divided by a negative, which is positive. So bc is greater than a."),
    single("Medium", "Algebra", "If 2^(3x − 1) = 4^(x + 2), what is the value of x?", ["1", "3", "4", "5", "6"], "5", "Write both sides with base 2.", "4^(x + 2) = 2^(2x + 4). Then 3x − 1 = 2x + 4, so x = 5."),
    numeric("Medium", "Geometry", "A rectangular box has inside dimensions 4, 6 and 12. What is the length of the longest straight segment that fits inside the box?", "14", "Use the three-dimensional form of the Pythagorean theorem.", "The space diagonal is √(16 + 36 + 144) = √196 = 14."),
    qc("Medium", "Geometry", "A rectangle has a diagonal of length 10.", "The area of the rectangle", "48", "D", "Try a 6 by 8 rectangle, then a very thin one.", "A 6 by 8 rectangle has area 48, which makes the quantities equal. A thin rectangle with the same diagonal has an area close to 0. The relationship cannot be determined."),
    multi("Hard", "Algebra", "Which of the following values of x satisfy the equation x² − 5|x| + 6 = 0?", ["−6", "−3", "−2", "2", "3", "5"], ["−3", "−2", "2", "3"], "Let u = |x| and factor.", "With u = |x|, u² − 5u + 6 = (u − 2)(u − 3) = 0. So |x| = 2 or |x| = 3, which gives four solutions."),
    single("Hard", "Number properties", "A positive integer n leaves a remainder of 7 when divided by 12 and a remainder of 3 when divided by 5. What is the least possible value of n?", ["19", "31", "43", "58", "67"], "43", "List numbers of the form 12k + 7.", "The candidates are 7, 19, 31, 43 and so on. Their remainders on division by 5 are 2, 4, 1 and 3. The first match is 43."),
    numeric("Medium", "Word problems", "Eight workers can complete a job in 15 days. After the 8 workers have worked for 5 days, 2 more workers join them. All work at the same constant rate. How many days does the whole job take?", "13", "Measure the job in worker-days.", "The job is 120 worker-days. After 5 days, 40 are done and 80 remain. Ten workers finish in 8 more days, for a total of 13.")
  ], q2: [
    qc("Medium", "Probability", "A bag contains 4 red and 6 blue marbles. Two marbles are drawn at random without replacement.", "The probability that both marbles are blue", "The probability that the marbles are of different colors", "B", "Count pairs out of 45.", "There are 15 blue pairs and 4 × 6 = 24 mixed pairs. So 15/45 is less than 24/45."),
    single("Hard", "Algebra", "A sequence is defined by a₁ = 3 and aₙ₊₁ = 2aₙ − 1 for every n ≥ 1. What is a₁₀?", ["511", "513", "1,023", "1,025", "2,049"], "1,025", "Write out a few terms and compare them with powers of 2.", "The terms are 3, 5, 9, 17 and so on. Each is one more than a power of 2, so aₙ = 2ⁿ + 1. Then a₁₀ = 1,024 + 1 = 1,025."),
    qc("Medium", "Statistics", "List X consists of 5 consecutive even integers. List Y consists of 5 consecutive odd integers.", "The standard deviation of list X", "The standard deviation of list Y", "C", "Standard deviation depends only on distances from the mean.", "In both lists the distances from the mean are 4, 2, 0, 2 and 4. The standard deviations are equal."),
    numeric("Medium", "Number properties", "How many integers from 1 to 200, inclusive, are divisible by 4 or by 6 or by both?", "67", "Subtract the overlap, which is the multiples of 12.", "There are 50 multiples of 4, 33 multiples of 6 and 16 multiples of 12. The count is 50 + 33 − 16 = 67."),
    qc("Hard", "Arithmetic", EQ, "2³⁰", "3²⁰", "B", "Rewrite both with the exponent 10.", "2³⁰ = 8¹⁰ and 3²⁰ = 9¹⁰. Since 9 is greater than 8, Quantity B is greater."),
    multi("Medium", "Ratio and proportion", "The ratio of a to b is 3 to 4, and the ratio of b to c is 6 to 5. If a, b and c are positive integers, which of the following could be the value of a + b + c?", ["31", "45", "62", "90", "93", "124"], ["31", "62", "93", "124"], "Scale both ratios so that b matches.", "With b = 12, the ratio a : b : c is 9 : 12 : 10. These have no common factor, so the sum must be a multiple of 31."),
    single("Hard", "Word problems", "Pens cost $3 each and notebooks cost $7 each. A customer buys at least one of each and spends exactly $100. What is the greatest number of notebooks the customer could have bought?", ["10", "11", "12", "13", "14"], "13", "The amount left for pens must be a multiple of 3.", "Fourteen notebooks cost $98 and leave $2, which does not buy pens. Thirteen cost $91 and leave $9, which buys 3 pens."),
    single("Easy", "Data interpretation", "By what percent did the number of visitors decrease from May to June?", ["18%", "33⅓%", "40%", "60%", "66⅔%"], "40%", "Divide the decrease by the May figure.", "The decrease is 45 − 27 = 18 thousand, and 18/45 = 40%.", { dataGraph: museumGraph }),
    single("Medium", "Data interpretation", "In March, 40 percent of visitors paid an admission fee of $15 each and the rest entered free. What was the total revenue from admission fees in March?", ["$144,000", "$180,000", "$270,000", "$450,000", "$480,000"], "$180,000", "Remember that the graph is in thousands.", "40% of 30,000 is 12,000 paying visitors. At $15 each, the revenue is $180,000.", { dataGraph: museumGraph }),
    multi("Medium", "Data interpretation", "Which of the following statements about the six months shown are true?", ["The median monthly number of visitors was 28.5 thousand.", "April and May together accounted for more than 45 percent of all visitors.", "The average (arithmetic mean) monthly number of visitors was 30 thousand."], ["The median monthly number of visitors was 28.5 thousand.", "The average (arithmetic mean) monthly number of visitors was 30 thousand."], "Find the total first, and watch for 'more than'.", "In order the values are 18, 24, 27, 30, 36 and 45, so the median is 28.5. The total is 180, so the mean is 30. April and May total 81, which is exactly 45% of 180 and not more.", { dataGraph: museumGraph }),
    qc("Hard", "Word problems", "In a group of 100 students, 60 study French and 55 study German.", "The number of students who study both languages", "20", "D", "Find the smallest and largest possible overlap.", "If every student studies at least one language, the overlap is 60 + 55 − 100 = 15. If every German student also studies French, it is 55. The overlap can fall on either side of 20."),
    numeric("Hard", "Algebra", "If x + 1/x = 5, what is the value of x³ + 1/x³?", "110", "Cube both sides of the equation.", "(x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x). So x³ + 1/x³ = 125 − 15 = 110."),
    multi("Hard", "Geometry", "A triangle has sides of length 5, 12 and x, and one of its angles is greater than 90°. Which of the following could be the value of x?", ["8", "10", "11", "12", "14", "17"], ["8", "10", "14"], "Treat x as the longest side, then treat 12 as the longest side.", "The triangle inequality requires 7 < x < 17, which rules out 17. The triangle is obtuse if x² > 25 + 144 = 169, so x > 13, or if 144 > 25 + x², so x² < 119. That allows 8, 10 and 14. For 11, x² = 121 and the triangle is acute."),
    qc("Medium", "Geometry", "A regular hexagon has sides of length s. An equilateral triangle has sides of length 2s.", "The area of the hexagon", "The area of the triangle", "A", "Divide both figures into small equilateral triangles of side s.", "The hexagon contains 6 equilateral triangles of side s. The large triangle contains 4."),
    numeric("Medium", "Statistics", "The 20 students in class A have an average (arithmetic mean) score of 78. The students in class B have an average score of 88. The average score for the two classes combined is 84. How many students are in class B?", "30", "Balance the distances from the combined average.", "Class A is 6 points below 84 and class B is 4 points above. So 20 × 6 = 4n, and n = 30.")
  ] },
  { q1: [
    qc("Medium", "Inequality", "x² > x", "x", "1", "D", "Test a negative number as well as a number above 1.", "If x = 2, Quantity A is greater. If x = −1, then x² = 1 > −1 and Quantity B is greater."),
    single("Medium", "Algebra", "If a + b = 7 and a² − b² = 21, what is the value of ab?", ["6", "10", "12", "14", "21"], "10", "Factor the difference of squares.", "(a + b)(a − b) = 21 gives a − b = 3. Then a = 5, b = 2 and ab = 10."),
    qc("Hard", "Arithmetic", EQ, "1/11 + 1/12 + 1/13 + … + 1/20", "1/2", "A", "Count the terms and compare each one with 1/20.", "There are 10 terms. The smallest is 1/20 and all the others are larger, so the sum is greater than 10 × 1/20 = 1/2."),
    numeric("Hard", "Arithmetic", "What is the units digit of 7⁸³ + 3⁴⁶?", "2", "The units digits of powers of 7 and of 3 repeat every 4 powers.", "Powers of 7 end in 7, 9, 3, 1. Since 83 leaves a remainder of 3 when divided by 4, 7⁸³ ends in 3. Powers of 3 end in 3, 9, 7, 1. Since 46 leaves a remainder of 2, 3⁴⁶ ends in 9. Then 3 + 9 = 12, which ends in 2."),
    multi("Hard", "Number properties", "If a, b and c are consecutive integers with a < b < c, which of the following must be even?", ["abc", "a + c", "ab + bc", "a² + b²", "a + b + c", "ac + 1"], ["abc", "a + c", "ab + bc"], "Write a = b − 1 and c = b + 1.", "Among three consecutive integers at least one is even, so abc is even. a + c = 2b is even. ab + bc = b(a + c) = 2b² is even. a² + b² adds one odd and one even square, so it is odd. a + b + c = 3b and ac + 1 = b² are even only when b is even."),
    qc("Hard", "Geometry", "A circle is inscribed in a square, and the square is inscribed in a larger circle.", "The ratio of the area of the larger circle to the area of the smaller circle", "2", "C", "Let the side of the square be 2.", "With a side of 2, the smaller radius is 1 and the larger radius is half the diagonal, or √2. The areas are π and 2π, so the ratio is 2."),
    single("Hard", "Word problems", "A boat travels 24 kilometers downstream and then 24 kilometers back upstream. The current flows at 2 kilometers per hour, and the trip takes 5 hours in total. What is the speed of the boat in still water, in kilometers per hour?", ["8", "9", "10", "11", "12"], "10", "Test the choices in 24/(v + 2) + 24/(v − 2).", "For v = 10, the times are 24/12 = 2 hours and 24/8 = 3 hours, a total of 5."),
    numeric("Medium", "Equations", "If √(x + 7) = x − 5, what is the value of x?", "9", "Square both sides, then check each solution in the original equation.", "Squaring gives x + 7 = x² − 10x + 25, or x² − 11x + 18 = 0. The solutions are 2 and 9. For x = 2 the right side is −3, which a square root cannot equal. So x = 9."),
    qc("Hard", "Statistics", "A list consists of 5 different positive integers. The average (arithmetic mean) and the median of the list are both 10.", "The greatest possible value of the largest integer in the list", "28", "B", "Make the other four integers as small as the conditions allow.", "The sum is 50. The integers are different, so the smallest possible others are 1, 2, 10 and 11, which total 24. The largest is then 26. The value 28 would require repeated integers."),
    multi("Hard", "Inequality", "If −3 ≤ x ≤ 2 and 1 ≤ y ≤ 4, which of the following could be the value of xy − x?", ["−12", "−9", "−4", "0", "6", "8"], ["−9", "−4", "0", "6"], "Factor the expression before finding its range.", "xy − x = x(y − 1), where 0 ≤ y − 1 ≤ 3. The least value is −3 × 3 = −9 and the greatest is 2 × 3 = 6. Every value between them is possible. Treating the terms xy and x separately gives a range that is too wide."),
    single("Hard", "Probability", "Events A and B are independent. The probability of A is 0.4, and the probability that at least one of A and B occurs is 0.7. What is the probability of B?", ["0.2", "0.3", "0.42", "0.5", "0.6"], "0.5", "Work with the probability that neither event occurs.", "The probability of neither is 0.3, and it equals 0.6 × (1 − P(B)). So 1 − P(B) = 0.5 and P(B) = 0.5."),
    numeric("Hard", "Geometry", "A trapezoid has parallel sides of length 10 and 24. Each of its other two sides has length 25. What is the area of the trapezoid?", "408", "Drop perpendiculars from the ends of the shorter parallel side.", "The trapezoid is isosceles, so each perpendicular cuts off a base of (24 − 10)/2 = 7. The height is √(625 − 49) = 24. The area is (10 + 24)/2 × 24 = 408.")
  ], q2: [
    qc("Hard", "Probability", "A fair coin is flipped 5 times.", "The probability of getting at least 3 heads", "The probability of getting exactly 2 or exactly 3 heads", "B", "Use symmetry for Quantity A.", "By symmetry the probability of at least 3 heads is 1/2, or 16/32. The probability of exactly 2 or 3 heads is (10 + 10)/32 = 20/32."),
    single("Hard", "Permutations and combinations", "In how many different ways can the letters of the word LEVEL be arranged so that the two L's are not next to each other?", ["12", "18", "24", "30", "48"], "18", "Subtract the arrangements in which the L's are together.", "There are 5!/(2! × 2!) = 30 arrangements in all. Treating LL as one block gives 4!/2! = 12. So 30 − 12 = 18."),
    qc("Hard", "Word problems", "The price of an item is increased by p percent, and the new price is then decreased by p percent, where 0 < p < 100.", "The original price", "The final price", "A", "Multiply (1 + p/100) by (1 − p/100).", "The combined factor is 1 − (p/100)², which is less than 1 for every p in the range. The original price is greater."),
    numeric("Hard", "Word problems", "The sum of the digits of a two-digit integer is 11. When the digits are reversed, the resulting integer is 27 greater than the original. What is the original integer?", "47", "Reversing changes the integer by 9 times the difference of the digits.", "9(u − t) = 27 gives u − t = 3. With t + u = 11, t = 4 and u = 7. The integer is 47."),
    qc("Hard", "Coordinate geometry", "Line k has negative slope and passes through the point (3, 4).", "The x-intercept of line k", "The y-intercept of line k", "D", "Compare a steep line with a shallow one.", "With slope −1, the intercepts are both 7. With slope −4, the x-intercept is 4 and the y-intercept is 16. The relationship cannot be determined."),
    multi("Hard", "Inequality", "If r < 0 < s and |r| > s, which of the following must be negative?", ["r + s", "r − s", "rs", "r² − s²", "s − r", "r/s + 1"], ["r + s", "r − s", "rs", "r/s + 1"], "Pick r = −3 and s = 2, then reason about each sign.", "r is farther from 0 than s, so r + s is negative. r − s and rs are negative because r is negative and s is positive. r/s is less than −1, so r/s + 1 is negative. r² − s² and s − r are both positive."),
    single("Hard", "Algebra", "The equation x² − bx + 36 = 0 has two different solutions, and both are positive integers. How many different values of b are possible?", ["3", "4", "5", "8", "9"], "4", "The solutions multiply to 36 and add to b.", "The pairs of different positive integers with product 36 are (1, 36), (2, 18), (3, 12) and (4, 9). Their sums are 37, 20, 15 and 13. The pair (6, 6) is excluded because the solutions must differ."),
    single("Medium", "Data interpretation", "If one of the surveyed transit commuters is chosen at random, what is the probability that the commuter travels under 5 miles?", ["3/20", "1/4", "3/8", "2/5", "3/5"], "2/5", "The group being sampled is transit commuters only.", "There are 60 + 70 + 20 = 150 transit commuters, and 60 of them travel under 5 miles. The probability is 60/150 = 2/5.", { dataTable: commuteTable }),
    single("Medium", "Data interpretation", "If 30 of the car commuters who travel 5 to 15 miles switched to transit, transit commuters would make up what percent of all the commuters surveyed?", ["37.5%", "42.5%", "45%", "47.5%", "50%"], "45%", "The number surveyed does not change.", "Transit commuters would number 150 + 30 = 180, and 180/400 = 45%.", { dataTable: commuteTable }),
    multi("Hard", "Data interpretation", "Which of the following statements are true?", ["More than three-fourths of the bicycle commuters travel under 5 miles.", "Of the commuters who travel over 15 miles, exactly 75 percent travel by car.", "Of the commuters who travel 5 to 15 miles, more than 55 percent travel by car."], ["More than three-fourths of the bicycle commuters travel under 5 miles.", "Of the commuters who travel over 15 miles, exactly 75 percent travel by car."], "Identify the correct base for each percent.", "50 of 60 bicycle commuters is about 83%. 60 of 80 commuters is exactly 75%. 90 of 170 commuters is about 53%, which is not more than 55%.", { dataTable: commuteTable }),
    qc("Hard", "Number properties", EQ, "The least positive integer n for which n! is divisible by 1,000", "14", "A", "How many factors of 5 does 1,000 have?", "1,000 = 2³ × 5³. The product n! first contains three factors of 5 at n = 15, and it already has more than enough factors of 2. The least n is 15."),
    numeric("Hard", "Geometry", "A sector of a circle has a central angle of 72° and an area of 20π. The length of the arc of the sector is kπ. What is the value of k?", "4", "The sector is one-fifth of the circle.", "The full circle has area 100π, so its radius is 10 and its circumference is 20π. One-fifth of that is 4π, so k = 4."),
    multi("Hard", "Statistics", "An integer x is added to the list 3, 5, 8, 8, 11. Which of the following could be the median of the new list?", ["5", "6", "6.5", "7", "7.5", "8.5"], ["6.5", "7", "7.5"], "With 6 numbers, the median is the average of the third and fourth.", "If x ≤ 5 the median is (5 + 8)/2 = 6.5. If x = 6 it is 7. If x = 7 it is 7.5. If x ≥ 8 it is 8."),
    qc("Hard", "Algebra", "x² + y² = 20 and xy = 8", "|x + y|", "6", "C", "Expand (x + y)².", "(x + y)² = 20 + 16 = 36, so |x + y| = 6."),
    numeric("Hard", "Number properties", "How many positive divisors of 720 are multiples of 6?", "16", "Each such divisor is 6 times a divisor of 120.", "720/6 = 120 = 2³ × 3 × 5, which has 4 × 2 × 2 = 16 divisors.")
  ] },
  { q1: [
    qc("Medium", "Arithmetic", EQ, "0.2% of 5,000", "5,000% of 0.2", "C", "Convert each percent carefully.", "0.002 × 5,000 = 10 and 50 × 0.2 = 10."),
    single("Hard", "Geometry", "ABCD is a square with sides of length 8. E is the midpoint of side BC and F is the midpoint of side CD. What is the area of triangle AEF?", ["20", "24", "28", "30", "32"], "24", "Subtract the three right triangles in the corners from the square.", "Triangles ABE and ADF each have area (8 × 4)/2 = 16. Triangle ECF has area (4 × 4)/2 = 8. Then 64 − 16 − 16 − 8 = 24."),
    qc("Hard", "Inequality", "0 < a < b < 1", "(a + 1)/(b + 1)", "a/b", "A", "Cross-multiply, since all the denominators are positive.", "Compare b(a + 1) = ab + b with a(b + 1) = ab + a. Since b is greater than a, Quantity A is greater."),
    numeric("Medium", "Algebra", "If 3ˣ = 5, what is the value of 3^(2x + 1)?", "75", "Split the exponent into parts.", "3^(2x + 1) = (3ˣ)² × 3 = 25 × 3 = 75."),
    multi("Hard", "Permutations and combinations", "Each person at a meeting shook hands exactly once with every other person at the meeting. Which of the following could be the total number of handshakes?", ["10", "14", "21", "28", "35", "45"], ["10", "21", "28", "45"], "The total has the form n(n − 1)/2.", "For n from 4 to 10, the totals are 6, 10, 15, 21, 28, 36 and 45. The numbers 14 and 35 do not appear."),
    qc("Hard", "Geometry", "P is a point inside an equilateral triangle with sides of length 6.", "The sum of the distances from P to the three sides of the triangle", "6", "B", "Join P to the three vertices and add the areas of the three smaller triangles.", "The three smaller triangles have total area (6/2)(sum of distances). This equals the full area, (√3/4) × 36 = 9√3. So the sum is 3√3, or about 5.2, wherever P lies."),
    single("Medium", "Statistics", "Scores on an exam are normally distributed with a mean of 500 and a standard deviation of 100. Approximately what percent of the scores are between 400 and 700?", ["68%", "82%", "84%", "95%", "98%"], "82%", "Split the interval at the mean.", "About 34% of scores lie between 400 and 500. About 48% lie between 500 and 700. The total is about 82%."),
    numeric("Medium", "Word problems", "In a survey of 120 people, 70 said they drink coffee, 55 said they drink tea and 20 said they drink neither. How many said they drink tea but not coffee?", "30", "First find how many drink at least one of the two.", "100 people drink at least one. Since 70 of them drink coffee, the other 30 drink only tea."),
    qc("Medium", "Word problems", "A merchant mixes x kilograms of coffee costing $8 per kilogram with y kilograms costing $12 per kilogram. The mixture costs more than $10 per kilogram.", "y", "x", "A", "The number 10 is halfway between 8 and 12.", "Equal amounts would cost exactly $10 per kilogram. A higher cost means there is more of the $12 coffee, so y > x."),
    multi("Medium", "Arithmetic", "Which of the following are equal to √75 + √12?", ["√87", "7√3", "√147", "21/√3", "3√7", "√300 − √27"], ["7√3", "√147", "21/√3", "√300 − √27"], "Simplify each radical to a multiple of √3.", "√75 + √12 = 5√3 + 2√3 = 7√3. Also √147 = 7√3, 21/√3 = 7√3 and √300 − √27 = 10√3 − 3√3 = 7√3."),
    single("Medium", "Algebra", "If g(x) = (x + 3)/(x − 2), what is the value of g(g(4))?", ["3/13", "7/6", "7/2", "13/3", "9/2"], "13/3", "Evaluate the inner function first.", "g(4) = 7/2. Then g(7/2) = (13/2)/(3/2) = 13/3."),
    numeric("Hard", "Ratio and proportion", "Alloy A contains copper and zinc in the ratio 3 to 2 by weight. Alloy B contains copper and zinc in the ratio 1 to 4 by weight. How many kilograms of alloy B must be combined with 30 kilograms of alloy A to give a mixture with equal weights of copper and zinc?", "10", "Write the total copper and total zinc in terms of b.", "Copper is 18 + 0.2b and zinc is 12 + 0.8b. Setting them equal gives 6 = 0.6b, so b = 10.")
  ], q2: [
    qc("Medium", "Statistics", "Set T consists of n consecutive integers, where n is even.", "The average (arithmetic mean) of set T", "The median of set T", "C", "Consecutive integers are evenly spaced.", "Any evenly spaced set is symmetric about its center, so its mean equals its median whether n is even or odd."),
    single("Hard", "Algebra", "What is the product of all the solutions of |x − 4| + |x + 2| = 10?", ["−24", "−12", "−8", "8", "24"], "−24", "Read the left side as a sum of distances from 4 and from −2.", "Between −2 and 4 the sum is always 6. To reach 10, x must lie 2 units beyond either end. So x = 6 or x = −4, and the product is −24."),
    qc("Hard", "Probability", "The probability of event E is 0.6 and the probability of event F is 0.5.", "The probability that both E and F occur", "0.3", "D", "Nothing says the events are independent.", "If the events are independent, the probability is 0.3. It can be as low as 0.6 + 0.5 − 1 = 0.1 and as high as 0.5."),
    numeric("Hard", "Statistics", "The average (arithmetic mean) of 8 numbers is 20. Three of the numbers are each increased by 4, and one of the other numbers, equal to 25, is removed. What is the average of the 7 numbers that remain?", "21", "Update the sum step by step.", "The sum is 160. It becomes 160 + 12 − 25 = 147. Then 147/7 = 21."),
    qc("Hard", "Inequality", "x²y > 0 and xy < 0", "x", "y", "B", "What does the first condition say about y?", "Since x² is positive, y must be positive. Then xy < 0 means x is negative. So y is greater."),
    multi("Medium", "Coordinate geometry", "A circle in the xy-plane has its center at the origin and a radius of 13. Which of the following points are on or inside the circle?", ["(−12, −5)", "(−9, 9)", "(0, −13)", "(5, 12)", "(7, −11)", "(10, 9)"], ["(−12, −5)", "(−9, 9)", "(0, −13)", "(5, 12)"], "Compare x² + y² with 169.", "The sums of squares are 169, 162, 169, 169, 170 and 181. The first four are at most 169."),
    single("Medium", "Word problems", "A shopkeeper marks an item 60 percent above cost and then sells it at 25 percent off the marked price, for a profit of $14. What was the cost of the item?", ["$40", "$56", "$70", "$84", "$112"], "$70", "Find the selling price as a multiple of the cost.", "The selling price is 1.6 × 0.75 = 1.2 times the cost. The profit is 0.2 times the cost, so the cost is 14/0.2 = $70."),
    single("Medium", "Data interpretation", "In which year was the percent increase in subscribers over the previous year the greatest?", ["2020", "2021", "2022", "2023", "2024"], "2023", "Divide each increase by the earlier value.", "The changes are 25% in 2020, 20% in 2021, −10% in 2022, 33⅓% in 2023 and 25% in 2024.", { dataGraph: subsGraph }),
    single("Hard", "Data interpretation", "Total revenue is the number of subscribers at year end times the revenue per subscriber. Revenue per subscriber was $12 in 2021 and $10 in 2024. By what percent did total revenue increase from 2021 to 2024?", ["15%", "20%", "25%", "37.5%", "50%"], "25%", "Compute both totals before comparing them.", "Revenue was 60 × 12 = 720 thousand dollars in 2021 and 90 × 10 = 900 thousand dollars in 2024. The increase is 180/720 = 25%.", { dataGraph: subsGraph }),
    multi("Hard", "Data interpretation", "Which of the following statements are true?", ["The number of subscribers in 2024 was 125 percent greater than the number in 2019.", "The average (arithmetic mean) of the six year-end figures was greater than 60 thousand.", "The number of subscribers increased by 12 percent from 2021 to 2023."], ["The number of subscribers in 2024 was 125 percent greater than the number in 2019.", "The average (arithmetic mean) of the six year-end figures was greater than 60 thousand."], "Separate 'percent greater than' from 'percent of', and thousands from percents.", "The rise from 40 to 90 is 50/40 = 125%. The six figures total 366, for a mean of 61. The rise from 60 to 72 is 12 thousand, which is 20%.", { dataGraph: subsGraph }),
    qc("Hard", "Geometry", EQ, "The area of an equilateral triangle with perimeter 42", "The area of a triangle with sides of length 13, 14 and 15", "A", "Both perimeters are 42. Drop an altitude to the side of length 14.", "The equilateral triangle has area (√3/4) × 14² = 49√3, or about 84.9. In the second triangle, the altitude to the side of length 14 splits it into parts of 5 and 9 and has length 12, so the area is 84. For a fixed perimeter, the equilateral triangle has the greatest area."),
    numeric("Hard", "Arithmetic", "What is the sum of all the multiples of 7 between 100 and 300?", "5586", "Find the first term, the last term and the number of terms.", "The multiples run from 105 to 294. There are (294 − 105)/7 + 1 = 28 of them, and their average is 199.5. The sum is 28 × 199.5 = 5,586."),
    multi("Hard", "Number properties", "When a positive integer n is divided by 9, the remainder is 5. Which of the following could be the remainder when n is divided by 6?", ["0", "1", "2", "3", "4", "5"], ["2", "5"], "List several values of n.", "The values of n are 5, 14, 23, 32 and so on. Their remainders on division by 6 alternate between 5 and 2. Every such n is 2 more than a multiple of 3, which rules out the rest."),
    qc("Hard", "Arithmetic", EQ, "99 × 101 × 10,001", "10⁸", "B", "Use the difference of squares twice.", "99 × 101 = 10⁴ − 1. Then (10⁴ − 1)(10⁴ + 1) = 10⁸ − 1, which is 1 less than Quantity B."),
    numeric("Hard", "Probability", "A box contains 10 parts, of which 3 are defective. If 3 parts are chosen at random without replacement, what is the probability that exactly 1 is defective? Enter a fraction or a decimal.", "21/40", "Count the selections with 1 defective and 2 good parts.", "There are 3 × 21 = 63 such selections out of 120. The probability is 63/120 = 21/40, or 0.525.")
  ] }
];

// Verbal questions for the four tests.
const verbalTests = [
  { v1: [
    tc("Medium", "The senator's speech was so ___ that reporters who had expected a clear position left the hall unable to say whether she supported the bill.", ["equivocal", "impassioned", "succinct", "derivative", "erudite"], "equivocal", "The reporters could not identify her position.", "'Equivocal' means open to more than one interpretation, which explains why no position could be identified."),
    tc("Medium", "Because the archive had been flooded twice, historians regarded the survival of the letters as little short of ___.", ["inevitable", "miraculous", "calamitous", "mundane", "spurious"], "miraculous", "How would people view survival after two floods?", "Survival under such conditions is extremely unlikely, so 'miraculous' fits. 'Calamitous' describes the floods and not the survival."),
    tc("Medium", "Though the new manager was (i)___ in meetings, rarely offering more than a sentence, her written reports were remarkably (ii)___, often running to forty pages of detailed analysis.", [["taciturn", "bellicose", "affable"], ["expansive", "cursory", "tentative"]], ["taciturn", "expansive"], "Each blank is defined by the phrase that follows it.", "'Taciturn' matches someone who rarely says more than a sentence. 'Expansive' matches reports of forty detailed pages. 'Though' marks the contrast."),
    tc("Hard", "Popular accounts present the inventor as a solitary genius, but the workshop's records (i)___ this picture. They show a (ii)___ enterprise in which dozens of assistants proposed, tested and refined designs, and in which the inventor's own contribution, though real, was hardly (iii)___.", [["belie", "corroborate", "embellish"], ["collaborative", "clandestine", "quixotic"], ["preeminent", "negligible", "verifiable"]], ["belie", "collaborative", "preeminent"], "Start with the second blank, which is explained by 'dozens of assistants'.", "Dozens of assistants make the enterprise 'collaborative'. The records therefore 'belie', or contradict, the solitary picture. 'Though real, was hardly' needs a strong word such as 'preeminent'. 'Hardly negligible' would mean the contribution was large, which breaks the contrast with 'though real'."),
    se("Easy", "The instructions were so ___ that even experienced technicians had to read them several times before they understood what to do.", ["convoluted", "tortuous", "succinct", "explicit", "tedious", "official"], ["convoluted", "tortuous"], "Look for two words meaning hard to follow.", "'Convoluted' and 'tortuous' both mean twisting and overly complex. 'Tedious' suggests boredom and has no partner."),
    se("Medium", "Critics who had praised the composer's early restraint were dismayed by the ___ orchestration of her latest symphony, in which every theme seems to arrive with brass, bells and full chorus.", ["bombastic", "grandiloquent", "austere", "spare", "melancholy", "inventive"], ["bombastic", "grandiloquent"], "The description after the comma shows excess.", "'Bombastic' and 'grandiloquent' both mean inflated and showy. 'Austere' and 'spare' are also a pair, but they describe the restraint of the early work."),
    se("Medium", "The treaty did little to ___ tensions along the border, where skirmishes became more frequent in the months after it was signed.", ["assuage", "mollify", "exacerbate", "inflame", "document", "anticipate"], ["assuage", "mollify"], "'Did little to' reverses the word you need.", "More skirmishes show that tensions were not eased. 'Assuage' and 'mollify' both mean to soothe. 'Exacerbate' and 'inflame' would reverse the logic."),
    ...rc(["Household account books are among the most tempting sources available to the social historian. Unlike diaries, which were often composed with some reader in mind, account books appear to record life without comment. A purchase of candles is simply a purchase of candles. Yet this apparent neutrality is itself a kind of claim, and it deserves scrutiny.",
      "What was entered depended on who kept the book and to whom the keeper answered. A wife who reported to her husband might omit a loan to a relative, while a steward might round a figure in his own favor. Even honest keepers recorded only transactions that involved money, leaving barter, gifts and unpaid labor out of view. The books remain invaluable, but chiefly to the historian who asks what a given keeper had reason to leave out."], [
      ["Medium", "The primary purpose of the passage is to", ["argue that a type of source requires more critical reading than it seems to need", "show that diaries are more reliable than account books", "explain how household spending changed over time", "defend social historians against a charge of carelessness", "propose a new method for dating household records"], "argue that a type of source requires more critical reading than it seems to need", "Look at how the first paragraph ends and how the second applies the point.", "The author says the neutrality of account books is only apparent and 'deserves scrutiny', then explains what the books leave out."],
      ["Medium", "The author mentions 'a purchase of candles' in order to", ["illustrate the seemingly plain character of entries in account books", "suggest that lighting was a major household expense", "give an example of an entry that a keeper might falsify", "show that account books contain trivial information", "contrast luxury goods with necessities"], "illustrate the seemingly plain character of entries in account books", "Read the sentence before the example.", "The example supports the statement that account books appear to record life without comment. The next sentence then questions that appearance."],
      ["Hard", "The passage suggests that an honestly kept account book would be likely to omit which of the following?", ["A day of unpaid help given by a neighbor at harvest", "A sack of flour traded for a pair of repaired boots", "A cash payment to a physician"], ["A day of unpaid help given by a neighbor at harvest", "A sack of flour traded for a pair of repaired boots"], "What did even honest keepers record?", "Honest keepers recorded only transactions that involved money. Unpaid labor and barter fall outside that limit. A cash payment falls within it."]
    ]),
    ...rc(["Last year the Millbrook Public Library stopped charging fines for overdue books. In the twelve months since, the number of books borrowed has risen by 18 percent. The library's director concludes that fines had been discouraging residents from borrowing."], [
      ["Medium", "Which of the following, if true, most seriously weakens the director's conclusion?", ["The library doubled its evening opening hours in the same month that it ended fines.", "Some borrowers returned books later than they had before fines ended.", "The fines had brought in only a small share of the library's budget.", "Several nearby libraries still charge fines for overdue books.", "Many residents said they approved of the decision to end fines."], "The library doubled its evening opening hours in the same month that it ended fines.", "Look for another possible cause of the increase.", "Longer opening hours that began at the same time offer another explanation for the increase in borrowing. The other statements do not supply a competing cause."],
      ["Medium", "The director's conclusion depends on which of the following assumptions?", ["The increase in borrowing was not mainly caused by some change other than the end of fines.", "Every resident of Millbrook knew that the library had charged fines.", "Borrowing will continue to rise at the same rate next year.", "Residents who borrowed more books also read more books.", "The library lost no books during the twelve months."], "The increase in borrowing was not mainly caused by some change other than the end of fines.", "Try denying each choice and see whether the argument survives.", "If some other change was the main cause of the increase, the evidence no longer supports the conclusion. The argument needs none of the other claims."]
    ])
  ], v2: [
    tc("Medium", "The biographer resists the temptation to treat her subject's youthful poems as ___ of later greatness, insisting that they be read as ordinary apprentice work.", ["harbingers", "repudiations", "parodies", "vestiges", "imitations"], "harbingers", "What would link early poems to later greatness?", "A 'harbinger' is a sign of something to come. The biographer refuses to read the early poems in that way. A 'vestige' is a trace of something past."),
    tc("Hard", "The committee's praise was ___: every compliment came joined to a reservation that all but canceled it.", ["unstinting", "backhanded", "belated", "unanimous", "ingenuous"], "backhanded", "The words after the colon define the blank.", "'Backhanded' praise carries an implied criticism. 'Unstinting' is the opposite."),
    tc("Medium", "Early reviewers found the theory (i)___, but as evidence accumulated their skepticism gave way to a grudging acceptance, and today the idea is so (ii)___ that textbooks state it without argument.", [["outlandish", "compelling", "commonplace"], ["entrenched", "contentious", "obscure"]], ["outlandish", "entrenched"], "Use 'skepticism' for the first blank and 'without argument' for the second.", "Skeptical reviewers would find the theory 'outlandish'. An idea stated without argument in textbooks is firmly 'entrenched'."),
    tc("Hard", "Far from (i)___ the dispute, the arbitrator's report (ii)___ it, since each side found in its careful wording fresh support for the position it already held.", [["resolving", "prolonging", "publicizing"], ["perpetuated", "adjudicated", "trivialized"]], ["resolving", "perpetuated"], "'Far from' requires the two blanks to be opposites.", "If each side found new support, the dispute continued. The report did not resolve it but 'perpetuated' it."),
    tc("Hard", "The author's (i)___ for understatement serves her well in the early chapters, where the horrors of the siege need no (ii)___. In the closing pages, however, the same reserve seems almost (iii)___, as though she had simply lost interest in the people whose suffering she records.", [["penchant", "disdain", "pretext"], ["embellishment", "restraint", "precedent"], ["perfunctory", "poignant", "scrupulous"]], ["penchant", "embellishment", "perfunctory"], "The last clause explains the third blank.", "Reserve is her habit, so she has a 'penchant' for understatement. Horrors that speak for themselves need no 'embellishment'. Writing that suggests lost interest is 'perfunctory'."),
    se("Medium", "Having made her fortune in shipping, she became a notably ___ patron, supporting hospitals and schools without ever asking that her name appear on a building.", ["munificent", "openhanded", "parsimonious", "ostentatious", "capricious", "prominent"], ["munificent", "openhanded"], "Supporting many institutions points to what quality?", "'Munificent' and 'openhanded' both mean very generous. 'Ostentatious' conflicts with her wish to remain unnamed."),
    se("Hard", "The apparent ___ of the two reports is misleading, for although they reach identical conclusions, they rest on assumptions that cannot both be true.", ["concord", "congruity", "disparity", "divergence", "thoroughness", "candor"], ["concord", "congruity"], "The reports appear to agree.", "Identical conclusions create an appearance of agreement. 'Concord' and 'congruity' both express this. 'Disparity' and 'divergence' name the hidden difference and not the appearance."),
    se("Hard", "The philosopher's style is so ___ that a single paragraph may contain an argument another writer would spread over a chapter.", ["terse", "laconic", "prolix", "discursive", "opaque", "graceful"], ["terse", "laconic"], "Much content in little space.", "'Terse' and 'laconic' both mean using few words. 'Prolix' and 'discursive' describe the reverse. 'Opaque' has no partner."),
    se("Medium", "Once considered ___, the regulation is now ignored so routinely that few officials can remember when it was last enforced.", ["inviolable", "sacrosanct", "obsolete", "superfluous", "ambiguous", "temporary"], ["inviolable", "sacrosanct"], "The sentence contrasts past respect with present neglect.", "'Inviolable' and 'sacrosanct' both mean too important to be broken. 'Obsolete' and 'superfluous' fit the present and not the past."),
    ...rc(["Periodical cicadas spend 13 or 17 years underground and then emerge together in enormous numbers. One explanation for this synchrony is predator satiation. Birds and other animals eat as many cicadas as they can, but so many appear at once that most survive to reproduce. An individual that emerged a year early would enjoy no such protection.",
      "Satiation accounts well for the synchrony, but it does not by itself account for the length of the cycles or for the fact that both numbers are prime. Some biologists have proposed that prime cycles reduce the chance of repeatedly coinciding with the peaks of predators whose own populations rise and fall over shorter periods. Others suggest that long prime cycles limit interbreeding between groups with different periods. Both ideas are plausible, and both are difficult to test, since a single experiment could outlast a scientist's career."], [
      ["Medium", "According to the passage, an individual cicada that emerged a year early would be at a disadvantage because it would", ["not be shielded by the large numbers of other cicadas", "find too little food above ground", "be unable to breed with cicadas of the same group in later years", "meet predators at the peak of their population cycle", "have failed to complete its development"], "not be shielded by the large numbers of other cicadas", "What is 'such protection' in the first paragraph?", "The protection comes from appearing among so many cicadas that predators cannot eat them all."],
      ["Medium", "The second paragraph serves mainly to", ["identify features that the first explanation leaves open and present possible accounts of them", "reject the explanation offered in the first paragraph", "describe an experiment that supports one of two competing hypotheses", "argue that prime-numbered cycles are a coincidence", "compare cicadas with other insects that have long life cycles"], "identify features that the first explanation leaves open and present possible accounts of them", "Notice the phrase 'does not by itself account for'.", "The paragraph accepts satiation as an account of synchrony, names what it does not explain and offers two proposals."],
      ["Hard", "Which of the following can be inferred about the two proposals discussed in the second paragraph?", ["They address a question that predator satiation does not fully answer.", "They have not been settled by direct experiment.", "They cannot both be correct."], ["They address a question that predator satiation does not fully answer.", "They have not been settled by direct experiment."], "Check whether the passage ever says that the two ideas conflict.", "The first two inferences follow from 'does not by itself account for' and 'difficult to test'. The passage never says that the proposals exclude each other."],
      ["Hard", "The author mentions 'a scientist's career' in order to", ["convey how long an adequate test of the proposals might take", "criticize biologists for abandoning difficult research", "suggest that the proposals are unlikely to be true", "compare the lifespan of cicadas with that of humans", "recommend that research be shared among institutions"], "convey how long an adequate test of the proposals might take", "The phrase explains why the ideas are difficult to test.", "Cycles of 13 or 17 years mean that an experiment covering several of them could last longer than a career."]
    ]),
    ...rc(["It is often said that a good translation should read as though it had been written in the reader's own language. The advice sounds modest, but it asks for a good deal. A text that never strikes its reader as foreign has had something removed from it, and the reader has no way of knowing what. A translation that lets a little strangeness through may be less comfortable, but it is in this respect more honest."], [
      ["Medium", "The author would most likely agree that a translation that reads with perfect ease", ["may hide from its readers the fact that something has been lost", "is the most difficult kind of translation to produce", "is always preferable to one that sounds foreign", "is dishonest only if the translator admits to changing the text", "shows that the original text was simply written"], "may hide from its readers the fact that something has been lost", "Focus on the third sentence.", "The author says that such a text has had something removed and that the reader cannot tell what."],
      ["Medium", "In the context in which it appears, 'modest' most nearly means", ["undemanding", "shy", "decent", "inexpensive", "sincere"], "undemanding", "The rest of the sentence supplies the contrast.", "The advice 'sounds modest, but it asks for a good deal'. The contrast is between asking for little and asking for much."]
    ])
  ] },
  { v1: [
    tc("Easy", "The lecturer's humor was so ___ that many in the audience did not realize a joke had been made until several seconds had passed.", ["subtle", "raucous", "offensive", "repetitive", "contagious"], "subtle", "Why might a joke go unnoticed at first?", "'Subtle' humor is delicate and easily missed."),
    tc("Medium", "Economists who had long treated the two markets as ___ were surprised when a shortage in one produced an immediate rise in prices in the other.", ["autonomous", "volatile", "lucrative", "nascent", "saturated"], "autonomous", "Their surprise tells you what they had believed.", "A shortage in one market affected the other, which would surprise people who thought the markets were independent, or 'autonomous'."),
    tc("Medium", "The curator's decision to hang the sketches beside the finished canvas is (i)___ because it lets visitors see how many of the painter's seemingly (ii)___ gestures were in fact planned well in advance.", [["illuminating", "distracting", "conventional"], ["spontaneous", "deliberate", "derivative"]], ["illuminating", "spontaneous"], "'Seemingly' and 'in fact' set up a contrast in the second blank.", "Gestures that were planned only seemed 'spontaneous'. Letting visitors see this makes the display 'illuminating'."),
    tc("Hard", "To call the reform a failure is (i)___, since its effects have barely begun to appear. Nevertheless, the (ii)___ with which officials have greeted every sign of trouble hardly inspires confidence, and even the policy's friends now wish for a little more (iii)___ and a little less cheerfulness.", [["premature", "redundant", "charitable"], ["complacency", "alarm", "rigor"], ["candor", "optimism", "secrecy"]], ["premature", "complacency", "candor"], "The final contrast with 'cheerfulness' helps with both later blanks.", "A judgment made before the effects appear is 'premature'. Officials who stay cheerful in the face of trouble show 'complacency'. The policy's friends would prefer honesty, or 'candor'."),
    se("Medium", "The witness gave a ___ account of the evening, one so detailed that it included the pattern on the plates.", ["meticulous", "painstaking", "sketchy", "perfunctory", "dubious", "reluctant"], ["meticulous", "painstaking"], "The amount of detail defines the blank.", "'Meticulous' and 'painstaking' both describe great care over detail. 'Sketchy' and 'perfunctory' are the opposite."),
    se("Medium", "Although the two scholars disagreed about nearly everything, their correspondence remained ___, with neither ever stooping to insult.", ["civil", "courteous", "acrimonious", "hostile", "sporadic", "scholarly"], ["civil", "courteous"], "Neither writer insulted the other.", "'Civil' and 'courteous' both mean polite. 'Acrimonious' and 'hostile' contradict the final phrase."),
    se("Hard", "The prince's advisers learned to dread his ___ temperament, for a remark that amused him in the morning might enrage him by noon.", ["mercurial", "volatile", "phlegmatic", "stolid", "vindictive", "regal"], ["mercurial", "volatile"], "His reactions change quickly.", "'Mercurial' and 'volatile' both mean subject to sudden change. 'Phlegmatic' and 'stolid' mean calm and hard to stir."),
    ...rc(["Firms that manage their supplies efficiently hold little in reserve. They order parts to arrive just as they are needed, often from the single supplier that offers the lowest price. In ordinary conditions the savings are real. When a port closes or a factory burns, however, the same firms discover that what they had called waste was in part a form of insurance.",
      "It would be a mistake to conclude that every firm should simply store more. Reserves cost money, and rivals that go without them will undercut the cautious in every year without a crisis. The difficulty is that the benefit of resilience is visible only when it is used, while its cost appears in every quarterly report. A manager who prepares wisely for a disaster that never comes will look, on paper, very much like a manager who overspends."], [
      ["Medium", "The passage is primarily concerned with", ["explaining why a sensible precaution is difficult for firms to justify", "recommending that firms rely on a single supplier", "describing the events that led to a particular shortage", "arguing that quarterly reports should be abolished", "showing that efficient firms are usually unprofitable"], "explaining why a sensible precaution is difficult for firms to justify", "Combine the main points of both paragraphs.", "The first paragraph shows the value of reserves. The second explains why their cost is easier to see than their benefit."],
      ["Medium", "The author suggests that a manager who prepares wisely for a disaster that does not occur", ["may be difficult to distinguish from one who spends carelessly", "will eventually be rewarded by investors", "has made an error in judging the risk", "should record the preparation as a form of insurance", "will force rivals to hold larger reserves"], "may be difficult to distinguish from one who spends carelessly", "Read the last sentence.", "The last sentence says that on paper the wise manager looks very much like one who overspends."],
      ["Hard", "In the first paragraph, the author's use of the phrase 'had called waste' suggests that the firms", ["had misjudged the value of what they eliminated", "had been dishonest in their public reports", "had disposed of parts that were defective", "had spent too much on insurance policies", "had failed to find the lowest prices"], "had misjudged the value of what they eliminated", "What do the firms discover about this 'waste'?", "The firms discover that the supposed waste had served as insurance, so their earlier label was mistaken."]
    ]),
    ...rc(["When the city of Alder Bay required restaurants to print calorie counts on their menus, researchers compared sales in the month before the rule with sales in the month after it. They found no change in the average number of calories per meal ordered. The city council concluded that the rule has had no effect on the nutritional quality of restaurant meals."], [
      ["Hard", "Which of the following, if true, most seriously undermines the council's conclusion?", ["Many restaurants reduced the calories in their dishes shortly before the rule took effect.", "Most residents of Alder Bay said that they noticed the calorie counts.", "The rule was opposed by an association of restaurant owners.", "Calorie counts are only one of several measures of nutritional quality used by dietitians in Alder Bay.", "Neighboring cities did not adopt a similar rule."], "Many restaurants reduced the calories in their dishes shortly before the rule took effect.", "Ask whether the 'before' month was already affected by the rule.", "If restaurants changed their dishes in advance, the rule had an effect that was already present in the 'before' month. The comparison would then miss it. The statement about other measures shows only that the evidence is incomplete, and it gives no sign that the rule had an effect."],
      ["Medium", "The researchers' method would be most improved by which of the following?", ["Including data from a period well before the rule was announced", "Asking the council to approve the results", "Limiting the study to restaurants with the highest prices", "Counting the number of menus printed by each restaurant", "Repeating the comparison for the same two months"], "Including data from a period well before the rule was announced", "Which change would provide a better baseline?", "An earlier baseline would capture sales before restaurants or diners began to react to the coming rule."]
    ])
  ], v2: [
    tc("Medium", "The architect defended the plain façade as ___ rather than dull, arguing that ornament would have distracted from the building's proportions.", ["austere", "opulent", "dilapidated", "whimsical", "monotonous"], "austere", "Find a favorable word for plainness.", "'Austere' presents plainness as deliberate and dignified. 'Monotonous' simply repeats the charge of dullness."),
    tc("Hard", "Although she is often described as an iconoclast, the critic's reverence for earlier masters suggests that this reputation is largely ___.", ["unearned", "indelible", "enviable", "hereditary", "salutary"], "unearned", "Does an iconoclast usually show reverence for past masters?", "An iconoclast attacks established figures. Her reverence for them shows that the label is not deserved, so 'unearned' fits."),
    tc("Medium", "The committee hoped that a brief statement would (i)___ public anxiety, but its vague wording had the opposite effect, (ii)___ the very rumors it was meant to silence.", [["allay", "register", "provoke"], ["fueling", "quelling", "tracing"]], ["allay", "fueling"], "'The opposite effect' connects the two blanks.", "The committee wanted to calm, or 'allay', anxiety. The opposite of silencing rumors is 'fueling' them."),
    tc("Hard", "Her colleagues mistook her silence for (i)___, but it was in fact a sign of (ii)___. She had seen the flaw at once and was weighing how to raise it without embarrassing its author.", [["incomprehension", "tact", "defiance"], ["discretion", "bewilderment", "indolence"]], ["incomprehension", "discretion"], "The second sentence explains what the silence really meant.", "She understood immediately, so the colleagues' mistake was to assume 'incomprehension'. Weighing how to avoid embarrassing someone shows 'discretion'."),
    tc("Hard", "The essay's argument is (i)___ in the strict sense, for its conclusion is already contained in its opening definition. That so many readers have found it persuasive is a tribute less to its logic than to its (ii)___, which is considerable, and which tends to (iii)___ the gap where the reasoning should be.", [["circular", "empirical", "inductive"], ["eloquence", "brevity", "originality"], ["obscure", "bridge", "widen"]], ["circular", "eloquence", "obscure"], "The clause after 'for' defines the first blank.", "An argument that assumes its conclusion is 'circular'. If logic does not explain its power to persuade, its 'eloquence' does. Fine writing hides, or 'obscures', the missing reasoning. It cannot actually 'bridge' the gap."),
    se("Medium", "The mayor's critics charged that the inquiry was a ___, arranged to give an appearance of openness while its findings had been settled in advance.", ["sham", "charade", "triumph", "landmark", "burden", "novelty"], ["sham", "charade"], "The inquiry only appeared to be open.", "'Sham' and 'charade' both describe an empty pretense."),
    se("Hard", "Far from being ___, the young pianist grew visibly uneasy whenever the conversation turned to her prizes.", ["vainglorious", "conceited", "diffident", "bashful", "talented", "forthcoming"], ["vainglorious", "conceited"], "'Far from being' reverses the sense of the blank.", "She dislikes attention to her prizes, so she is the opposite of boastful. 'Vainglorious' and 'conceited' both mean excessively proud. 'Diffident' and 'bashful' describe her actual manner."),
    se("Hard", "The minister's resignation, though announced as ___, had in fact been demanded by the cabinet the night before.", ["voluntary", "uncoerced", "compulsory", "obligatory", "regrettable", "imminent"], ["voluntary", "uncoerced"], "The announcement differed from the truth.", "The truth is that the resignation was demanded. The announcement claimed the opposite, that it was 'voluntary' or 'uncoerced'."),
    se("Medium", "The new evidence did not refute the hypothesis, but it did ___ confidence in it.", ["erode", "undermine", "bolster", "reinforce", "measure", "presuppose"], ["erode", "undermine"], "'Did not refute, but' points to a weaker negative effect.", "'Erode' and 'undermine' both mean to weaken. 'Bolster' and 'reinforce' would not follow from 'did not refute, but'."),
    ...rc(["Suppose that a painting admired for a century as the work of a master is shown to be a recent forgery. Nothing on the canvas has changed. If we valued the painting for its appearance, we ought to value it now exactly as we did before. That we do not has led some critics to accuse the art world of snobbery, of having admired a signature all along.",
      "The accusation is too quick. We do not admire only how a painting looks. We admire what someone did in making it. To solve a problem of light and depth for the first time is one achievement, and to reproduce the solution later is another, even if the results cannot be told apart. The discovery of a forgery does not alter the canvas, but it does correct our belief about which achievement we were looking at. A price that falls after such a discovery may of course reflect snobbery as well. The point is that it need not."], [
      ["Medium", "The author's main point is that", ["a change in our estimate of a forged painting can be reasonable even though its appearance is unchanged", "forgeries are easier to detect than critics believe", "the appearance of a painting has no bearing on its value", "critics of the art world are motivated by envy", "the price of a painting is a reliable guide to its merit"], "a change in our estimate of a forged painting can be reasonable even though its appearance is unchanged", "Find the author's reply to the accusation of snobbery.", "The author argues that we value the achievement as well as the look, so learning that a work is forged can properly change our view."],
      ["Hard", "The first paragraph presents a line of reasoning that the author goes on to", ["dispute by rejecting one of its assumptions", "support with historical examples", "endorse with minor qualifications", "dismiss as insincere", "extend to other forms of art"], "dispute by rejecting one of its assumptions", "Which assumption does the second paragraph deny?", "The reasoning assumes that we value a painting only for its appearance. The second paragraph denies this."],
      ["Hard", "With which of the following statements would the author be likely to agree?", ["Two works that look identical may represent different achievements.", "Snobbery may sometimes play a part in the reaction to a forgery.", "Learning that a painting is forged corrects a mistaken belief."], ["Two works that look identical may represent different achievements.", "Snobbery may sometimes play a part in the reaction to a forgery.", "Learning that a painting is forged corrects a mistaken belief."], "Check each statement against the second paragraph.", "All three appear there. The results 'cannot be told apart' yet the achievements differ. A price 'may of course reflect snobbery as well'. The discovery 'does correct our belief'."],
      ["Medium", "In the context in which it appears, 'quick' most nearly means", ["hasty", "clever", "brief", "lively", "energetic"], "hasty", "The author thinks the accusation skips a step.", "The accusation is 'too quick' because it reaches its conclusion without considering what else we admire."]
    ]),
    ...rc(["A lichen looks like a single plant, but it is a partnership between a fungus and an organism, usually an alga, that can photosynthesize. The fungus provides shelter and holds water, and its partner supplies sugars. Textbooks often present the arrangement as a model of mutual benefit. Some biologists prefer a cooler description. They note that the alga can often live alone while the fungus in nature seldom does, and they compare the fungus to a farmer and the alga to a crop."], [
      ["Medium", "The comparison to a farmer and a crop is used to suggest that", ["the relationship may favor one partner more than the other", "lichens could be grown for food", "the alga cannot survive without the fungus", "the fungus produces sugars for its partner", "textbooks describe the partnership accurately"], "the relationship may favor one partner more than the other", "Why does the author call this a 'cooler description'?", "The comparison is offered against the idea of equal benefit. A farmer manages a crop for the farmer's own advantage."],
      ["Medium", "The passage provides information that answers which of the following questions?", ["What does each partner in a lichen contribute?", "Is the photosynthetic partner in a lichen always an alga?", "How long can a lichen survive without water?"], ["What does each partner in a lichen contribute?", "Is the photosynthetic partner in a lichen always an alga?"], "Look closely at the word 'usually'.", "The passage states what each partner supplies. It says the partner is 'usually an alga', so not always. It does not say how long a lichen can last without water."]
    ])
  ] },
  { v1: [
    tc("Hard", "The minister's memoir is curiously ___ about the scandal that ended his career, devoting two chapters to his garden and one sentence to his resignation.", ["reticent", "garrulous", "remorseful", "vindictive", "lucid"], "reticent", "How much does he say about the scandal?", "'Reticent' means unwilling to speak freely. One sentence on the scandal shows reticence. 'Garrulous' might suit the garden chapters only."),
    tc("Hard", "What the reviewer took for profundity was merely ___, the ordinary thoughts of an ordinary mind wrapped in difficult language.", ["obfuscation", "erudition", "sagacity", "concision", "irreverence"], "obfuscation", "The phrase after the comma restates the blank.", "'Obfuscation' means making something unclear. Ordinary thoughts in difficult language fit this. 'Erudition' and 'sagacity' would be genuine merits."),
    tc("Hard", "The general's admirers praise his (i)___, citing the speed with which he changed plans at the river crossing. His detractors see in the same episode only (ii)___, and note that he had changed plans three times that morning already.", [["adaptability", "obstinacy", "foresight"], ["vacillation", "resolve", "temerity"]], ["adaptability", "vacillation"], "Both sides are judging the same behavior, which is changing plans.", "Admirers see quick changes as 'adaptability'. Detractors see repeated changes as an inability to decide, or 'vacillation'."),
    tc("Hard", "It is a (i)___ of the genre that the detective should be eccentric, and readers now accept the opium, the orchids and the violin without comment. In this novel, by contrast, the investigator's utter (ii)___ comes as a surprise, and the author exploits it skillfully. Suspects who would guard their words before a genius are (iii)___ before a man who seems to be thinking about lunch.", [["convention", "defect", "parody"], ["ordinariness", "ingenuity", "arrogance"], ["unguarded", "evasive", "deferential"]], ["convention", "ordinariness", "unguarded"], "'By contrast' sets the second blank against 'eccentric'.", "An expected feature is a 'convention'. The opposite of eccentricity is 'ordinariness'. Suspects who would guard their words before a genius are 'unguarded' before a man who seems harmless."),
    se("Hard", "The diplomat's gift was an ability to be ___ without being dishonest. She could decline to answer a question so gracefully that the questioner went away satisfied.", ["evasive", "noncommittal", "forthright", "candid", "mendacious", "loquacious"], ["evasive", "noncommittal"], "What is she doing when she declines to answer?", "Avoiding an answer without lying is being 'evasive' or 'noncommittal'. 'Mendacious' means dishonest, which the sentence rules out."),
    se("Hard", "Scholars once dismissed the chronicle as ___, but recent excavations have confirmed so many of its details that it is now treated as a serious source.", ["apocryphal", "fictitious", "authoritative", "reliable", "verbose", "archaic"], ["apocryphal", "fictitious"], "Confirmation of its details changed the scholars' opinion.", "The chronicle was once thought to be untrue. 'Apocryphal' and 'fictitious' both express this. 'Authoritative' and 'reliable' describe the present view."),
    se("Medium", "The company's rapid growth was ___, and within two years of its peak it had closed half its stores.", ["ephemeral", "short-lived", "sustained", "enduring", "unprecedented", "deceptive"], ["ephemeral", "short-lived"], "How long did the growth last?", "'Ephemeral' and 'short-lived' both mean lasting only briefly. 'Sustained' and 'enduring' contradict the closures."),
    ...rc(["A failed attempt to replicate an experiment is commonly reported as a refutation. The report is often premature. Two laboratories that follow the same published procedure may still differ in ways that neither has thought to mention, and a result that appears in one setting and not in another may be real but narrower than was first supposed.",
      "Yet this defense can be abused. If every failure is attributed to some unnoticed difference in conditions, then no failure could ever count against a claim, and the claim would be safe only because it had been emptied of content. What distinguishes a legitimate appeal to hidden conditions from an evasive one is whether the appeal is itself put to the test. The scientist who says that humidity explains the discrepancy owes us an experiment in which humidity is varied."], [
      ["Hard", "Which of the following best describes the structure of the passage?", ["A common judgment is questioned, and then a limit is placed on the objection to it.", "Two theories are compared, and one is shown to be superior.", "A procedure is described, and then its history is traced.", "A problem is stated, and several unrelated solutions are listed.", "A claim is made, and evidence from several experiments is offered for it."], "A common judgment is questioned, and then a limit is placed on the objection to it.", "What does 'Yet this defense can be abused' do?", "The first paragraph questions the habit of treating failed replication as refutation. The second paragraph limits how far that defense can be taken."],
      ["Hard", "The author mentions 'humidity' in order to", ["give an example of an explanation that needs to be tested", "identify the most common cause of failed replications", "show that laboratories control their conditions poorly", "suggest that weather affects most experiments", "defend a scientist against an unfair charge"], "give an example of an explanation that needs to be tested", "Read the sentence that comes before the example.", "The previous sentence says an appeal to hidden conditions must itself be tested. The humidity example shows what this requires."],
      ["Hard", "According to the passage, a claim that no failure could count against would be", ["protected at the cost of saying nothing", "more reliable than a claim that had been refuted", "narrower than was first supposed", "acceptable if it had been published", "supported by unnoticed differences in conditions"], "protected at the cost of saying nothing", "Paraphrase 'emptied of content'.", "The passage says such a claim would be safe only because it had been emptied of content."]
    ]),
    ...rc(["In the province of Verland, cyclists have been required to wear helmets for five years. Over that period the number of cyclists treated in hospitals for head injuries has fallen by 40 percent. Supporters of the law say that this decline shows how well helmets protect the people who wear them."], [
      ["Hard", "Which of the following, if true, most seriously weakens the supporters' argument?", ["The number of people who cycle in Verland has fallen by about half since the law was passed.", "Some cyclists in Verland still do not wear helmets.", "Hospitals in Verland have improved their treatment of head injuries.", "The number of drivers treated for head injuries has stayed the same.", "Helmets sold in Verland must meet a strict safety standard."], "The number of people who cycle in Verland has fallen by about half since the law was passed.", "Consider the rate of injury as well as the number of injuries.", "If cycling fell by about half, a 40 percent fall in injuries could come simply from fewer cyclists, with no fall in the risk to each one. Better treatment would not reduce the number of cyclists treated."],
      ["Hard", "Which of the following, if true, would most strengthen the supporters' argument?", ["The number of cyclists treated for injuries to other parts of the body did not fall over the same period.", "The law was popular with the parents of young children.", "Helmets became less expensive during the five years.", "Cyclists in Verland travel shorter distances on average than cyclists elsewhere.", "The number of bicycle shops in Verland rose slightly."], "The number of cyclists treated for injuries to other parts of the body did not fall over the same period.", "Which fact would rule out a general decline in cycling or in accidents?", "If other injuries held steady, there was probably no general fall in cycling or in accidents. The decline is then specific to the part of the body that helmets protect."]
    ])
  ], v2: [
    tc("Medium", "A plan so ___ that it depended on six separate strangers behaving exactly as predicted was unlikely to survive contact with the real world.", ["byzantine", "expedient", "pragmatic", "resilient", "prosaic"], "byzantine", "What kind of plan has many parts that must all work?", "'Byzantine' means excessively complicated."),
    tc("Hard", "The poet's late work has been called ___, but the charge confuses difficulty with carelessness, for every apparent disorder in these lines proves on inspection to be calculated.", ["slapdash", "abstruse", "elegiac", "precious", "pedantic"], "slapdash", "The critics accuse the work of carelessness.", "The author says the charge mistakes difficulty for carelessness, so the charge itself must be one of carelessness. 'Slapdash' means careless. 'Abstruse' means difficult, which the author would accept."),
    tc("Hard", "Advocates of the policy concede that its benefits are (i)___, visible only in the aggregate and over decades. They argue, however, that a benefit is not (ii)___ merely because no single person can point to it.", [["diffuse", "dramatic", "retroactive"], ["illusory", "intangible", "deferred"]], ["diffuse", "illusory"], "The second blank names an inference that the advocates reject.", "Benefits seen only in the aggregate are 'diffuse'. The advocates deny that this makes them unreal, or 'illusory'. They would not deny that the benefits are 'deferred', since they concede that decades are needed."),
    tc("Hard", "The historian is too (i)___ to claim that the drought caused the revolt, but the care with which she (ii)___ the two chronologies leaves little doubt about what she thinks.", [["circumspect", "partisan", "credulous"], ["juxtaposes", "conflates", "disregards"]], ["circumspect", "juxtaposes"], "She avoids a direct claim but still conveys a view.", "A cautious, or 'circumspect', historian would not assert the cause. Placing the chronologies side by side, or 'juxtaposing' them, hints at it. 'Conflates' means confusing two things, which does not suit 'care'."),
    tc("Hard", "Defenders of the old curriculum were not, as is often alleged, simply (i)___. Many had proposed changes of their own. What they resisted was the (ii)___ with which the new program was imposed, and the assumption that anyone who asked for evidence of its merits must be acting from (iii)___ motives.", [["reactionary", "progressive", "indifferent"], ["haste", "reluctance", "transparency"], ["ulterior", "altruistic", "pedagogical"]], ["reactionary", "haste", "ulterior"], "The second sentence rebuts the allegation in the first.", "People who had proposed changes were not merely 'reactionary'. They objected to 'haste' in imposing the program. The unfair assumption was that people who asked for evidence had hidden, or 'ulterior', motives."),
    se("Hard", "The novel's humor is ___ enough to wound, and several of the author's former friends recognized themselves in its pages and never spoke to him again.", ["caustic", "mordant", "genial", "benign", "topical", "erratic"], ["caustic", "mordant"], "The humor hurt people.", "'Caustic' and 'mordant' both mean biting. 'Genial' and 'benign' mean kindly."),
    se("Hard", "The senator, never one to let consistency stand in the way of advantage, ___ the position that she had defended for a decade.", ["repudiated", "disavowed", "espoused", "championed", "clarified", "revisited"], ["repudiated", "disavowed"], "What would an inconsistent politician do to a former position?", "'Repudiated' and 'disavowed' both mean rejected any connection with. 'Espoused' and 'championed' would show consistency."),
    se("Hard", "For all its ___, the theory has proved useful, and engineers who know that it is false in every detail continue to rely on its predictions.", ["shortcomings", "deficiencies", "elegance", "refinement", "notoriety", "complexity"], ["shortcomings", "deficiencies"], "'For all its' means 'despite its'.", "The theory is useful despite being false in every detail. 'Shortcomings' and 'deficiencies' name its faults. 'Elegance' and 'refinement' would not contrast with 'useful'."),
    se("Medium", "The lawyer's questions grew steadily more ___, until even the judge asked what bearing they had on the case.", ["tangential", "peripheral", "germane", "pertinent", "aggressive", "repetitive"], ["tangential", "peripheral"], "The judge doubted their relevance.", "'Tangential' and 'peripheral' both mean only slightly connected to the subject. 'Germane' and 'pertinent' mean relevant."),
    ...rc(["Dictionaries are often consulted as though they were statutes. A disputed word is looked up, a definition is read aloud, and the argument is declared over. Most modern lexicographers would be uneasy in the role of legislator. Their aim is to report how words are used, and a usage that spreads widely enough will be recorded whether or not they admire it.",
      "It does not follow that the public is simply confused. A record of usage is also, in effect, evidence of what most readers will understand, and someone who wishes to be understood has good reason to consult it. The dictionary's authority is thus real but borrowed. It is the authority of a careful witness and not that of a judge. Trouble arises only when we ask the witness to tell us how people ought to have spoken."], [
      ["Hard", "The author's attitude toward people who consult dictionaries to settle disputes is best described as", ["partly critical but willing to grant that their practice has a basis", "contemptuous of their ignorance", "indifferent to their reasons", "wholly approving of their respect for rules", "puzzled by their lack of interest in language"], "partly critical but willing to grant that their practice has a basis", "The second paragraph begins by qualifying the first.", "The first paragraph questions treating dictionaries as statutes. The second says the public is not simply confused and has good reason to consult them."],
      ["Hard", "The author calls the dictionary's authority 'borrowed' because it", ["derives from the usage that the dictionary records", "is granted by the courts for a limited time", "was taken over from older dictionaries", "depends on the personal reputation of its editors", "can be withdrawn by lexicographers"], "derives from the usage that the dictionary records", "What does a witness report?", "Like a witness, the dictionary has authority only because it accurately reports something else, which is how people use words."],
      ["Hard", "Which of the following can be inferred from the passage about most modern lexicographers?", ["They might record a usage that they personally dislike.", "They do not see their main task as settling how words should be used.", "They believe that the public should stop consulting dictionaries."], ["They might record a usage that they personally dislike.", "They do not see their main task as settling how words should be used."], "Review the last two sentences of the first paragraph.", "Usage is recorded 'whether or not they admire it', and they would be 'uneasy in the role of legislator'. Nothing suggests that they want people to stop using dictionaries."],
      ["Medium", "In the context in which it appears, 'statutes' is used to suggest something that", ["commands", "endures", "deceives", "describes", "commemorates"], "commands", "Compare 'legislator' later in the paragraph.", "A statute is a law. The author means that people treat a dictionary as a source of binding rules."]
    ]),
    ...rc(["Some lakes lay down a pair of thin layers of sediment each year, a coarse one in the season of melting and a fine one in winter, when the water is still. Counting these pairs, which are called varves, gives a calendar of years. The calendar is not infallible. A violent storm may add a layer that looks like a year, and a slide on the lake floor may erase several. For this reason researchers compare counts from more than one core before they rely on a date."], [
      ["Medium", "According to the passage, a storm could cause a researcher to", ["overestimate the number of years represented in a core", "underestimate the number of years represented in a core", "mistake a fine layer for a coarse one", "conclude that a lake had dried up", "collect too few cores from a lake"], "overestimate the number of years represented in a core", "What happens to the count if an extra layer looks like a year?", "An added layer that looks like a year would be counted as one, so the total would be too high. A slide would have the opposite effect."],
      ["Hard", "The passage implies that comparing several cores is useful because", ["an error that affects one core may not appear in another", "deeper cores contain thicker layers", "each core records a different season", "storms leave no trace in most lakes", "the coarse layers can be counted without the fine ones"], "an error that affects one core may not appear in another", "Why would a second core help if a slide had erased some layers?", "Comparison helps only if the cores can differ in their errors. A mismatch between counts would show that something had been added or lost."]
    ])
  ] },
  { v1: [
    tc("Hard", "Although the settlement was hailed as ___, it did little more than postpone the questions on which the parties most deeply disagreed.", ["definitive", "provisional", "equitable", "clandestine", "punitive"], "definitive", "'Although' contrasts the praise with a mere postponement.", "A settlement that postpones the main questions is not final. It was wrongly praised as 'definitive'. 'Provisional' would remove the contrast."),
    tc("Hard", "The scientist's ___ in the face of public ridicule was not stubbornness, for she abandoned the theory at once when a colleague showed her a genuine error.", ["steadfastness", "obduracy", "chagrin", "levity", "acquiescence"], "steadfastness", "You need a favorable word that could be confused with stubbornness.", "'Steadfastness' is admirable firmness. 'Obduracy' means stubbornness, which the sentence denies."),
    tc("Hard", "Because the subject invites (i)___, the author's calm is all the more welcome. She sets out the case against the company with a (ii)___ that is more damaging than outrage would have been.", [["invective", "neutrality", "speculation"], ["dispassion", "vehemence", "levity"]], ["invective", "dispassion"], "Both blanks relate to the author's calm.", "Her calm is welcome because the subject tempts writers to angry attack, or 'invective'. Her own manner is calm, which is 'dispassion', and it is contrasted with outrage."),
    tc("Hard", "The museum's label describes the bowl as purely (i)___, but the wear along its rim tells a different story. Someone ate from it, and did so often. The case is a useful (ii)___ to those who assume that beauty and use are (iii)___, and that whatever is finely made must have been made only to be seen.", [["ornamental", "utilitarian", "ceremonious"], ["corrective", "concession", "incentive"], ["incompatible", "inseparable", "subjective"]], ["ornamental", "corrective", "incompatible"], "The wear on the rim shows daily use, and the label claims otherwise.", "The label claims the bowl was only decorative, or 'ornamental'. The evidence serves as a 'corrective' to a mistaken assumption. That assumption is that beauty and use cannot go together, so they are 'incompatible'."),
    se("Hard", "The ambassador's remarks were ___, offering listeners the comfort of familiar phrases and nothing that they could remember an hour later.", ["anodyne", "bland", "trenchant", "incisive", "inflammatory", "extemporaneous"], ["anodyne", "bland"], "Comforting and easily forgotten.", "'Anodyne' and 'bland' both mean unlikely to provoke or interest. 'Trenchant' and 'incisive' mean sharp and penetrating."),
    se("Hard", "It would be ___ to accuse the author of plagiarism on the strength of a single shared phrase, particularly one so common.", ["rash", "precipitate", "prudent", "judicious", "customary", "magnanimous"], ["rash", "precipitate"], "Is one common phrase enough evidence?", "Accusing someone on such weak evidence would be hasty. 'Rash' and 'precipitate' both mean acting too quickly."),
    se("Hard", "The two brothers were temperamentally opposite. The elder was reckless with money, while the younger was so ___ that he reused envelopes.", ["frugal", "thrifty", "profligate", "prodigal", "ingenious", "solitary"], ["frugal", "thrifty"], "Reusing envelopes shows what attitude to spending?", "'Frugal' and 'thrifty' both mean careful with money. 'Profligate' and 'prodigal' describe the elder brother."),
    ...rc(["Musicians who perform old works on the instruments of the composer's day are sometimes said to restore the music to its original form. The claim is strongest where it concerns sound. A keyboard instrument with light action and a quick decay makes certain rapid passages clear that on a modern piano can blur, and hearing them so can change our sense of what the composer intended.",
      "But a performance is an event with listeners, and the listeners cannot be restored. An audience that has heard two centuries of later music will not be startled by a chord that startled the first audience. If the composer's aim was the shock, then the faithful performer faces a dilemma. To play the notes as written, on the proper instrument, is to lose the effect, and to recover the effect is to alter the notes. The movement is best understood not as a restoration but as a fresh interpretation, and it loses nothing by admitting as much."], [
      ["Hard", "The author's main objection to the idea that old music can be 'restored' is that", ["the effect of a work depends partly on listeners who no longer exist", "instruments of the period are too fragile to be played", "modern pianos produce a better sound than earlier instruments", "composers rarely left clear instructions for performers", "performers are not trained to use older instruments"], "the effect of a work depends partly on listeners who no longer exist", "Read the opening sentence of the second paragraph.", "The author says the listeners cannot be restored, since modern audiences hear with later music in mind."],
      ["Hard", "The 'dilemma' mentioned in the second paragraph arises because", ["fidelity to the notes and fidelity to the effect may call for different performances", "the composer's intentions cannot be known", "older instruments cannot play every note that is written", "audiences prefer familiar works to unfamiliar ones", "performers disagree about which instrument is proper"], "fidelity to the notes and fidelity to the effect may call for different performances", "The sentence after the word states both sides.", "Playing the notes as written loses the effect. Recovering the effect requires changing the notes."],
      ["Medium", "The author's overall view of performances on period instruments is that they are", ["valuable but misdescribed", "accurate but dull", "fashionable but harmful", "sincere but incompetent", "popular but unoriginal"], "valuable but misdescribed", "Consider the end of each paragraph together.", "The author credits these performances with clarifying the music, but argues that they should be called interpretation and not restoration."]
    ]),
    ...rc(["A software company allowed its employees to choose whether to work at home. After a year, those who chose to work at home had completed more projects on average than those who chose the office. The company's president has therefore proposed that all employees be required to work at home in order to raise productivity."], [
      ["Hard", "The president's reasoning is most vulnerable to the criticism that it", ["overlooks the possibility that the employees who chose to work at home differ from the others in ways that affect productivity", "relies on information gathered over too long a period", "assumes that the company's employees all have the same job title", "fails to show that employees dislike working in the office", "confuses the number of employees with the number of projects"], "overlooks the possibility that the employees who chose to work at home differ from the others in ways that affect productivity", "How were the two groups formed?", "The employees chose their own group. More productive workers, or workers whose projects suit home working, may have chosen home. Requiring everyone to work there might not have the same result."],
      ["Hard", "Which of the following, if true, would most support the president's proposal?", ["Employees who were assigned at random to work at home completed more projects than those assigned to the office.", "Most employees who chose to work at home live far from the office.", "Employees who chose the office reported that they were satisfied with their choice.", "The company would save money by giving up its office.", "Other software companies let employees choose where to work."], "Employees who were assigned at random to work at home completed more projects than those assigned to the office.", "Look for evidence that removes the effect of choice.", "Random assignment makes the groups comparable, so a difference in output could be attributed to the place of work. Saving money is a benefit, but it does not bear on productivity."]
    ])
  ], v2: [
    tc("Hard", "To describe the treaty as ___ is to ignore the months of bitter negotiation that produced its every clause.", ["effortless", "ineffectual", "contentious", "momentous", "onerous"], "effortless", "Which description would the bitter negotiation contradict?", "Months of bitter negotiation contradict the idea that the treaty was 'effortless'. They would support 'contentious' and do not bear on the others."),
    tc("Hard", "The young economist's paper was less a refutation of the prevailing model than a ___ of it, keeping its central mechanism while discarding two assumptions that had always been awkward.", ["refinement", "repudiation", "caricature", "popularization", "reiteration"], "refinement", "The core is kept and some faults are removed.", "Keeping the mechanism while dropping awkward assumptions improves the model. That is a 'refinement'. 'Reiteration' would leave the model unchanged."),
    tc("Hard", "The committee's insistence on (i)___ is understandable, but a rule that permits no exceptions will sooner or later produce a result so (ii)___ that those who wrote the rule will be the first to demand its repeal.", [["uniformity", "leniency", "secrecy"], ["perverse", "salutary", "predictable"]], ["uniformity", "perverse"], "'No exceptions' defines the first blank.", "A rule with no exceptions reflects a desire for 'uniformity'. Only a very bad result would lead its authors to demand repeal, so 'perverse' fits."),
    tc("Hard", "Critics have long treated the painter's letters as (i)___ to his canvases, consulting them only to date a picture or identify a sitter. This new edition makes that attitude hard to (ii)___, for the letters prove to be works of art in their own right.", [["ancillary", "integral", "antithetical"], ["sustain", "censure", "discern"]], ["ancillary", "sustain"], "The critics used the letters only as aids.", "Letters consulted only for facts about the pictures are treated as secondary, or 'ancillary'. If they are works of art themselves, that attitude is hard to maintain, or 'sustain'."),
    tc("Hard", "The film's admirers call it (i)___, by which they appear to mean that nothing in it is explained. But ambiguity is a virtue only when the possibilities it leaves open are worth (ii)___. Here the viewer who takes the trouble to consider them finds that each is as (iii)___ as the last.", [["enigmatic", "didactic", "sentimental"], ["entertaining", "foreclosing", "resenting"], ["vacuous", "provocative", "coherent"]], ["enigmatic", "entertaining", "vacuous"], "In the second blank, one choice has a less common meaning.", "A film that explains nothing is 'enigmatic'. To 'entertain' a possibility is to consider it. The author finds the ambiguity to be no virtue here, so the possibilities are empty, or 'vacuous'."),
    se("Hard", "The biographer's tone is ___ throughout, and one longs for a single admission that her subject was ever mistaken, idle or unkind.", ["hagiographic", "adulatory", "disparaging", "censorious", "detached", "colloquial"], ["hagiographic", "adulatory"], "The biographer never admits a fault.", "'Hagiographic' and 'adulatory' both describe excessive praise. 'Disparaging' and 'censorious' would mean the reverse."),
    se("Hard", "What began as a minor disagreement over seating became, through the ___ of both families, a feud that lasted forty years.", ["intransigence", "obstinacy", "forbearance", "clemency", "affluence", "ingenuity"], ["intransigence", "obstinacy"], "What quality would keep a small quarrel alive?", "'Intransigence' and 'obstinacy' both mean a refusal to yield. 'Forbearance' and 'clemency' would have ended the quarrel."),
    se("Hard", "The minister's apology was so ___ that it deepened the offense, for it regretted only that some people had misunderstood him.", ["disingenuous", "insincere", "contrite", "penitent", "verbose", "public"], ["disingenuous", "insincere"], "He did not admit any fault.", "An apology that blames its listeners is not genuine. 'Disingenuous' and 'insincere' both express this. 'Contrite' and 'penitent' mean truly sorry."),
    se("Medium", "Rather than ___ the old bridge, the engineers proposed to strengthen its piers and keep it in service.", ["raze", "demolish", "fortify", "buttress", "survey", "photograph"], ["raze", "demolish"], "'Rather than' contrasts with keeping the bridge.", "'Raze' and 'demolish' both mean to tear down. 'Fortify' and 'buttress' match what the engineers did propose."),
    ...rc(["Each generation of fishers, foresters and naturalists tends to take the conditions of its own youth as the normal state of the world. A bay that seems healthy to a young observer may look sadly depleted to an older one, and both may be unaware of how it looked a century earlier. The phenomenon has been called the shifting baseline. Because each decline is measured from a point that has already moved, a large loss can pass unnoticed as a series of small ones.",
      "Historical records are the obvious remedy, but they must be used with care. Early travelers who wrote of rivers so full that one could walk across on the backs of fish were not conducting a census. Some wished to attract settlers, and others wished to be read. Even so, the direction of the evidence is often consistent across writers who had different reasons to exaggerate, or no reason at all, and that consistency is informative in a way that no single account can be."], [
      ["Medium", "The passage suggests that a 'shifting baseline' makes it difficult to", ["recognize the full extent of a gradual loss", "persuade fishers to keep records", "distinguish healthy species from diseased ones", "measure conditions in the present", "compare one bay with another"], "recognize the full extent of a gradual loss", "Read the last sentence of the first paragraph.", "Each decline is measured from a point that has already moved, so a large loss looks like several small ones."],
      ["Hard", "The author mentions travelers who 'wished to attract settlers' in order to", ["give one reason why some early accounts may be unreliable", "explain why populations of fish declined", "show that early travelers were careful observers", "argue that historical records should not be used", "identify the first people to notice a shifting baseline"], "give one reason why some early accounts may be unreliable", "The author has just said that records must be used with care.", "A wish to attract settlers would be a motive to exaggerate, which is why such accounts call for care."],
      ["Hard", "According to the author, early accounts are most informative when", ["writers with different motives point in the same direction", "they are written by professional naturalists", "they describe a single place in great detail", "they give exact numbers", "they were published soon after they were written"], "writers with different motives point in the same direction", "What does the author say about 'consistency'?", "Agreement among writers who had different reasons to exaggerate, or none, is unlikely to result from any one bias."],
      ["Hard", "Which of the following situations illustrates the phenomenon described in the first paragraph?", ["A forester judges a forest to be intact because it looks as it did when she began work, although most of its largest trees were cut before she was born.", "A naturalist finds that a population of birds is larger than it was in his youth.", "A young diver calls a reef flourishing, although older divers remember it as far richer."], ["A forester judges a forest to be intact because it looks as it did when she began work, although most of its largest trees were cut before she was born.", "A young diver calls a reef flourishing, although older divers remember it as far richer."], "Look for a person who takes recent conditions as the normal state.", "The forester and the young diver both use their own early experience as the standard, and so they miss an earlier loss. The naturalist notices a change, and the change is an increase."]
    ]),
    ...rc(["It is tempting to say that technical questions should be left to experts and questions of value to the public. The division is neat, but few real questions respect it. To ask whether a dam is safe is to ask both how likely it is to fail and how great a likelihood is acceptable. An engineer can answer the first question. The second belongs to anyone who lives downstream."], [
      ["Medium", "The author uses the example of the dam to show that", ["a single question may have both technical and evaluative parts", "engineers often misjudge the safety of dams", "the public is unable to understand technical risks", "people who live near dams oppose their construction", "questions of value can be answered by calculation"], "a single question may have both technical and evaluative parts", "Count the questions contained in 'is it safe'.", "Asking whether a dam is safe involves the probability of failure, which is technical, and the acceptable level of risk, which is a matter of value."],
      ["Hard", "Which of the following statements is most consistent with the author's view?", ["An expert who declares a product 'safe' has made a judgment that goes beyond technical knowledge.", "The public should decide how likely a dam is to fail.", "Experts and the public should never discuss the same question.", "Questions of value are less important than technical ones.", "Most technical questions have no correct answer."], "An expert who declares a product 'safe' has made a judgment that goes beyond technical knowledge.", "Apply the lesson of the dam to a new case.", "To call something safe is to say that its risk is acceptable. In the author's view, technical knowledge alone cannot settle that."]
    ])
  ] }
];

// Builds the four tests from the question banks, in the order the exam screen uses.
const TEST_INFO = [
  ["Mixed review A", "mixed", "Medium", "Mostly medium questions across arithmetic, algebra, geometry, statistics and all verbal formats."],
  ["Mixed review B", "mixed", "Medium", "A second medium set with more word problems, ratios, sequences and argument passages."],
  ["Hard review A", "hard", "Hard", "Harder number properties, inequalities, probability and denser verbal reasoning."],
  ["Hard review B", "hard", "Hard", "Harder statistics, coordinate geometry, ratios and three-blank text completions."]
];

function shuffleChoices(list, key) {
  // Fixed shuffle: the same question always shows its choices in the same order, so saved sessions stay valid.
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822507) >>> 0;
    hash = (hash ^ (hash >>> 13)) >>> 0;
    const j = hash % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function finishQuestions(questions, prefix) {
  return questions.map((question, index) => {
    const id = `${prefix}-${index + 1}`;
    const result = { ...question, id };
    if (question.shuffle && question.choices) result.choices = shuffleChoices(question.choices, id);
    if (question.shuffle && question.blanks) result.blanks = question.blanks.map((column, i) => shuffleChoices(column, `${id}-blank-${i}`));
    return result;
  });
}

function buildTests() {
  return TEST_INFO.map(([focus, quantFocus, complexity, description], index) => {
    const n = index + 1;
    const groups = [verbalTests[index].v1, quantTests[index].q1, verbalTests[index].v2, quantTests[index].q2];
    return { id: `test-${n}`, name: `Set 2, Practice Test ${n}`, focus, quantFocus, complexity, description,
      sections: SECTION_BLUEPRINTS.map((section, i) => ({ ...section, questions: finishQuestions(groups[i], `set2-t${n}-${section.id}`) })) };
  });
}

// Estimated GRE scaled scores.
// Raw score is the number of correct answers. Every question counts the same and wrong answers cost nothing.
// ETS publishes raw-to-scaled tables for its own practice tests, which have 35 scored questions per measure.
// The raw score is put on that 35-question scale, looked up in both tables, and the two results are averaged.
// ETS does not publish a table for the current adaptive test, so the result is an estimate.
// Practice Test 1: https://www.ets.org/content/dam/ets-india/pdfs/gre/gre-practice-test-1-evaluating-performance-18-point.pdf
// Practice Test 3: https://www.cn.ets.org/pdfs/gre/gre-practice-test-3-evaluating-performance-18-point.pdf
const SCALED_SCORES = {   // index is the raw score, 0 to 35
  verbal: [
    [130, 130, 130, 130, 130, 131, 134, 136, 138, 139, 141, 142, 144, 145, 146, 147, 149, 150, 151, 152, 153, 154, 155, 156, 157, 159, 160, 161, 162, 164, 165, 167, 168, 170, 170, 170],
    [130, 130, 130, 132, 134, 136, 138, 139, 141, 142, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 165, 166, 167, 169, 170, 170]
  ],
  quant: [
    [130, 130, 130, 130, 130, 130, 132, 134, 136, 138, 139, 141, 142, 144, 145, 146, 147, 149, 150, 151, 152, 153, 155, 156, 157, 158, 160, 161, 163, 164, 166, 167, 169, 170, 170, 170],
    [130, 130, 130, 130, 132, 134, 136, 137, 138, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 149, 150, 151, 152, 153, 154, 155, 156, 157, 159, 160, 162, 163, 165, 167, 170, 170]
  ]
};
// Percent of test takers who scored lower, for scores 130 to 170. ETS, July 2022 to June 2025. null means ETS reports none.
// https://www.br.ets.org/content/dam/ets-org/pdfs/gre/gre-guide-table-1a.pdf
const PERCENTILES = {
  verbal: [null, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10, 11, 14, 16, 18, 21, 24, 27, 30, 34, 39, 43, 48, 54, 59, 64, 68, 72, 76, 79, 82, 85, 88, 90, 93, 95, 96, 97, 98, 99, 99],
  quant: [null, null, null, 1, 1, 1, 2, 2, 3, 4, 5, 6, 7, 9, 10, 12, 14, 16, 19, 21, 23, 26, 29, 31, 34, 37, 39, 42, 45, 47, 50, 53, 57, 60, 63, 67, 72, 75, 80, 85, 89]
};

function estimateScaled(measure, correct, total) {
  if (!total) return null;
  const raw = (correct / total) * 35;
  const below = Math.floor(raw);
  const above = Math.min(35, below + 1);
  const results = SCALED_SCORES[measure].map(table => table[below] + (raw - below) * (table[above] - table[below]));
  const score = Math.round((results[0] + results[1]) / 2);
  return { score, low: Math.round(Math.min(...results)), high: Math.round(Math.max(...results)), percentile: PERCENTILES[measure][score - 130] };
}

function scaledScores(result) {
  const verbal = estimateScaled("verbal", result.verbalCorrect, result.verbalTotal);
  const quant = estimateScaled("quant", result.quantCorrect, result.quantTotal);
  return { verbal, quant };
}

function describeScaled(estimate) {
  const range = estimate.low === estimate.high ? "" : `Range ${estimate.low} to ${estimate.high}. `;
  return `${range}${estimate.percentile === null ? "" : `Above ${estimate.percentile}% of test takers.`}`;
}


function formatNumber(value) {
  if (Number.isInteger(value)) return String(value);
  return String(Math.round(value * 100) / 100);
}

const tests = buildTests();

// Turns {a//b}, ^{ }, _{ } and √{ } into fractions, powers, subscripts and radicals. Everything else is escaped.
function renderMath(text) {
  const source = String(text);
  let at = 0;
  function group() {
    const parts = [""];
    while (at < source.length && source[at] !== "}") {
      if (source.startsWith("//", at)) { parts.push(""); at += 2; continue; }
      parts[parts.length - 1] += piece();
    }
    at += 1;
    return parts;
  }
  function piece() {
    const char = source[at];
    if ("^_√".includes(char) && source[at + 1] === "{") {
      at += 2;
      const inner = group().join("//");
      if (char === "^") return `<sup>${inner}</sup>`;
      if (char === "_") return `<sub>${inner}</sub>`;
      return `<span class="radical">√<span>${inner}</span></span>`;
    }
    if (char === "{") {
      at += 1;
      const parts = group();
      return parts.length === 2 ? `<span class="fraction"><span>${parts[0]}</span><span>${parts[1]}</span></span>` : `{${parts.join("//")}}`;
    }
    at += 1;
    return escapeHtml(char);
  }
  let html = "";
  while (at < source.length) html += piece();
  return html;
}

function showText(element, text, question) {
  if (question.math) element.innerHTML = renderMath(text);
  else element.textContent = text;
}

function renderImages(images) {
  const wrapper = document.createElement("div");
  wrapper.className = "figure-row";
  images.forEach(image => {
    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.alt;
    img.width = image.width;
    img.height = Math.round(image.width * image.ratio[1] / image.ratio[0]);
    wrapper.appendChild(img);
  });
  return wrapper;
}
const SCORE_HISTORY_KEY = "greSet2ScoreHistory";
const SESSION_STORAGE_KEY = "greSet2Sessions";
const state = {
  selectedTest: null,
  currentSessionId: null,
  currentSectionIndex: 0,
  currentQuestionIndex: 0,
  answers: {},
  marked: {},
  sectionTimers: [],
  timerId: null,
  timerPaused: false,
  realMode: false,
  testInProgress: false,
  currentResultSaved: false,
  completedSections: new Set(),
  reviewQuestionId: null,
  filters: {
    search: "",
    section: "all",
    focus: "all"
  }
};

const els = {
  app: document.getElementById("app"),
  startScreen: document.getElementById("start-screen"),
  examScreen: document.getElementById("exam-screen"),
  summaryScreen: document.getElementById("summary-screen"),
  navLinks: document.querySelectorAll(".nav-link"),
  dashboardPanels: document.querySelectorAll(".dashboard-panel"),
  topStartTests: document.getElementById("top-start-tests"),
  topViewScores: document.getElementById("top-view-scores"),
  homeStartTests: document.getElementById("home-start-tests"),
  homeViewScores: document.getElementById("home-view-scores"),
  testList: document.getElementById("test-list"),
  sessionList: document.getElementById("session-list"),
  testSearch: document.getElementById("test-search"),
  sectionFilter: document.getElementById("section-filter"),
  focusFilter: document.getElementById("focus-filter"),
  resetFilters: document.getElementById("reset-filters"),
  scoreOverview: document.getElementById("score-overview"),
  scoreTrendChart: document.getElementById("score-trend-chart"),
  sectionBarChart: document.getElementById("section-bar-chart"),
  scoreHistory: document.getElementById("score-history"),
  clearScores: document.getElementById("clear-scores"),
  timerSection: document.getElementById("timer-section"),
  timer: document.getElementById("timer"),
  examModeBadge: document.getElementById("exam-mode-badge"),
  realModeCopy: document.getElementById("real-mode-copy"),
  pauseTimer: document.getElementById("pause-timer"),
  resumeTimer: document.getElementById("resume-timer"),
  sectionNav: document.getElementById("section-nav"),
  activeTestName: document.getElementById("active-test-name"),
  sectionTitle: document.getElementById("section-title"),
  progressCopy: document.getElementById("progress-copy"),
  questionNav: document.getElementById("question-nav"),
  questionType: document.getElementById("question-type"),
  questionHeading: document.getElementById("question-heading"),
  hintButton: document.getElementById("hint-button"),
  hintPanel: document.getElementById("hint-panel"),
  questionContent: document.getElementById("question-content"),
  answerArea: document.getElementById("answer-area"),
  prevQuestion: document.getElementById("prev-question"),
  markQuestion: document.getElementById("mark-question"),
  nextQuestion: document.getElementById("next-question"),
  finishSection: document.getElementById("finish-section"),
  exitTest: document.getElementById("exit-test"),
  summaryTestName: document.getElementById("summary-test-name"),
  scoreCards: document.getElementById("score-cards"),
  reviewList: document.getElementById("review-list"),
  reviewDetail: document.getElementById("review-detail"),
  retakeTest: document.getElementById("retake-test"),
  chooseTest: document.getElementById("choose-test")
};

function init() {
  renderTestList();
  renderSessionList();
  renderScoresDashboard();
  bindEvents();
}

function bindEvents() {
  els.navLinks.forEach(link => {
    link.addEventListener("click", () => activatePanel(link.dataset.target));
  });
  [els.topStartTests, els.homeStartTests].forEach(button => {
    button.addEventListener("click", () => activatePanel("tests-panel"));
  });
  [els.topViewScores, els.homeViewScores].forEach(button => {
    button.addEventListener("click", () => activatePanel("scores-panel"));
  });
  els.testSearch.addEventListener("input", event => {
    state.filters.search = event.target.value.trim().toLowerCase();
    renderTestList();
  });
  els.sectionFilter.addEventListener("change", event => {
    state.filters.section = event.target.value;
    renderTestList();
  });
  els.focusFilter.addEventListener("change", event => {
    state.filters.focus = event.target.value;
    renderTestList();
  });
  els.resetFilters.addEventListener("click", resetFilters);
  els.clearScores.addEventListener("click", clearScoreHistory);
  els.pauseTimer.addEventListener("click", pauseTimer);
  els.resumeTimer.addEventListener("click", resumeTimer);
  els.prevQuestion.addEventListener("click", () => moveQuestion(-1));
  els.nextQuestion.addEventListener("click", () => moveQuestion(1));
  els.markQuestion.addEventListener("click", toggleMarked);
  els.finishSection.addEventListener("click", finishSection);
  els.exitTest.addEventListener("click", exitToStart);
  els.hintButton.addEventListener("click", toggleHint);
  els.retakeTest.addEventListener("click", retakeCurrentTest);
  els.chooseTest.addEventListener("click", exitToStart);
}

function activatePanel(targetId) {
  const panel = document.getElementById(targetId);
  if (!panel) return;
  els.navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.target === targetId);
  });
  els.dashboardPanels.forEach(item => {
    item.classList.toggle("hidden", item.id !== targetId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetFilters() {
  state.filters = { search: "", section: "all", focus: "all" };
  els.testSearch.value = "";
  els.sectionFilter.value = "all";
  els.focusFilter.value = "all";
  renderTestList();
}

function renderTestList() {
  els.testList.innerHTML = "";
  const visibleTests = tests.filter(testMatchesFilters);
  if (!visibleTests.length) {
    els.testList.innerHTML = `<div class="empty-state">No tests match the current filters.</div>`;
    return;
  }
  visibleTests.forEach(test => {
    const card = document.createElement("article");
    card.className = "test-card";
    const totalQuestions = test.sections.reduce((total, section) => total + section.count, 0);
    const totalMinutes = test.sections.reduce((total, section) => total + section.minutes, 0);
    const category = getFocusCategory(test);
    card.innerHTML = `
      <div class="test-main">
        <span class="test-icon">${getFocusIcon(category)}</span>
        <div>
          <p class="eyebrow">${test.source || "Set 2"}</p>
          <h3>${test.name}</h3>
          <p>${test.description}</p>
        </div>
      </div>
      <div class="test-meta">
        ${test.source ? "" : "<span>V</span>"}
        <span>Q</span>
        <small>${totalQuestions} questions</small>
      </div>
      <div class="test-focus-cell">
        <strong>${test.focus}</strong>
        ${test.complexity ? `<span class="complexity-pill complexity-${slugify(test.complexity)}">${escapeHtml(test.complexity)} complexity</span>` : ""}
        <span>${formatMinutes(totalMinutes)}</span>
      </div>
      <div class="test-start-controls">
        <label>
          <span>Start at</span>
          <select aria-label="Starting section">
            ${test.sections.map((section, index) => `<option value="${index}">${section.label}</option>`).join("")}
          </select>
        </label>
        <label class="real-mode-toggle">
          <input type="checkbox">
          <span>Real mode</span>
        </label>
        <button class="primary-button" type="button">Start</button>
      </div>
    `;
    const startSelect = card.querySelector("select");
    const realModeInput = card.querySelector('input[type="checkbox"]');
    realModeInput.addEventListener("change", () => {
      startSelect.disabled = realModeInput.checked;
      if (realModeInput.checked) startSelect.value = "0";
    });
    card.querySelector("button").addEventListener("click", () => {
      const realMode = realModeInput.checked;
      const sectionIndex = realMode ? 0 : Number(startSelect.value);
      startTest(test.id, sectionIndex, { realMode });
    });
    els.testList.appendChild(card);
  });
}

function testMatchesFilters(test) {
  const searchTarget = `${test.source || ""} ${test.name} ${test.focus} ${test.description}`.toLowerCase();
  if (state.filters.search && !searchTarget.includes(state.filters.search)) return false;
  if (state.filters.focus !== "all" && getFocusCategory(test) !== state.filters.focus) return false;
  if (state.filters.section === "all") return true;
  if (state.filters.section === "mixed") return true;
  return test.sections.some(section => section.id.startsWith(state.filters.section));
}

function getFocusCategory(test) {
  if (test.quantFocus === "hard") return "hard";
  if (test.quantFocus === "book") return "book";
  if (test.quantFocus.startsWith("geometry")) return "geometry";
  if (test.quantFocus === "algebra") return "algebra";
  if (test.quantFocus === "arithmetic") return "arithmetic";
  if (test.quantFocus === "data") return "data";
  return "mixed";
}

function getFocusIcon(category) {
  return {
    mixed: "M",
    geometry: "G",
    algebra: "x",
    arithmetic: "%",
    data: "#",
    hard: "H",
    book: "B"
  }[category] || "T";
}

function slugify(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function formatMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours ? `${hours}h ${minutes}m` : `${minutes}m`;
}

function renderSessionList() {
  const sessions = loadSessions();
  if (!sessions.length) {
    els.sessionList.innerHTML = `<div class="empty-state">No tests are in progress. Exit a practice test to save it here.</div>`;
    return;
  }

  els.sessionList.innerHTML = "";
  sessions.forEach(session => {
    const test = tests.find(item => item.id === session.testId);
    if (!test) return;
    const section = test.sections[session.currentSectionIndex] || test.sections[0];
    const totalQuestions = test.sections.reduce((total, item) => total + item.count, 0);
    const answeredCount = Object.keys(session.answers || {}).filter(questionId => {
      const answer = session.answers[questionId];
      if (Array.isArray(answer)) return answer.length > 0;
      return answer !== undefined && String(answer).trim() !== "";
    }).length;
    const updated = new Date(session.updatedAt);
    const card = document.createElement("article");
    card.className = "session-card";
    card.innerHTML = `
      <div>
        <p class="eyebrow">${escapeHtml(session.mode || "Practice")} session</p>
        <h3>${escapeHtml(test.name)}</h3>
        <p>${escapeHtml(test.focus)}</p>
      </div>
      <div class="session-meta">
        <span>${escapeHtml(section.label)}</span>
        <span>Question ${session.currentQuestionIndex + 1}</span>
        <span>${answeredCount}/${totalQuestions} answered</span>
        <span>${Number.isNaN(updated.getTime()) ? "" : updated.toLocaleString()}</span>
      </div>
      <div class="session-actions">
        <button class="secondary-button" type="button" data-action="delete">Delete</button>
        <button class="primary-button" type="button" data-action="resume">Resume</button>
      </div>
    `;
    card.querySelector('[data-action="resume"]').addEventListener("click", () => resumeSession(session.id));
    card.querySelector('[data-action="delete"]').addEventListener("click", () => deleteSession(session.id));
    els.sessionList.appendChild(card);
  });
}

function loadSessions() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(dropWritingSection) : [];
  } catch {
    return [];
  }
}

function dropWritingSection(session) {
  if (!Array.isArray(session.sectionTimers) || session.sectionTimers.length !== 5) return session;
  const inWriting = session.currentSectionIndex === 0;
  return {
    ...session,
    currentSectionIndex: inWriting ? 0 : session.currentSectionIndex - 1,
    currentQuestionIndex: inWriting ? 0 : session.currentQuestionIndex,
    sectionTimers: session.sectionTimers.slice(1),
    completedSections: (session.completedSections || []).filter(index => index > 0).map(index => index - 1),
    answers: Object.fromEntries(Object.entries(session.answers || {}).filter(([id]) => !id.includes("-writing-"))),
    marked: Object.fromEntries(Object.entries(session.marked || {}).filter(([id]) => !id.includes("-writing-")))
  };
}

function saveSessions(sessions) {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    // Session saving is best effort; the app should still run without local storage.
  }
}

function saveCurrentSession() {
  if (!state.selectedTest || state.realMode) return null;
  const now = new Date().toISOString();
  const sessionId = state.currentSessionId || `${Date.now()}-${state.selectedTest.id}`;
  const session = {
    id: sessionId,
    testId: state.selectedTest.id,
    mode: state.realMode ? "Real" : "Practice",
    currentSectionIndex: state.currentSectionIndex,
    currentQuestionIndex: state.currentQuestionIndex,
    answers: state.answers,
    marked: state.marked,
    sectionTimers: state.sectionTimers,
    completedSections: [...state.completedSections],
    timerPaused: true,
    createdAt: state.currentSessionId
      ? loadSessions().find(item => item.id === state.currentSessionId)?.createdAt || now
      : now,
    updatedAt: now
  };
  const sessions = loadSessions().filter(item => item.id !== sessionId);
  sessions.unshift(session);
  saveSessions(sessions.slice(0, 20));
  state.currentSessionId = sessionId;
  renderSessionList();
  return sessionId;
}

function resumeSession(sessionId) {
  const session = loadSessions().find(item => item.id === sessionId);
  const test = session ? tests.find(item => item.id === session.testId) : null;
  if (!session || !test) return;

  clearInterval(state.timerId);
  state.selectedTest = cloneTest(test);
  state.currentSessionId = session.id;
  state.currentSectionIndex = clampIndex(session.currentSectionIndex, state.selectedTest.sections.length);
  const section = state.selectedTest.sections[state.currentSectionIndex];
  state.currentQuestionIndex = clampIndex(session.currentQuestionIndex, section.questions.length);
  state.answers = session.answers || {};
  state.marked = session.marked || {};
  state.sectionTimers = Array.isArray(session.sectionTimers)
    ? session.sectionTimers.map(value => Math.max(0, Number(value) || 0))
    : state.selectedTest.sections.map(item => item.minutes * 60);
  state.completedSections = new Set(Array.isArray(session.completedSections) ? session.completedSections : []);
  state.realMode = session.mode === "Real";
  state.testInProgress = true;
  state.currentResultSaved = false;
  state.timerPaused = true;
  state.reviewQuestionId = null;
  showScreen("exam");
  startTimer();
  renderExam();
}

function deleteSession(sessionId) {
  saveSessions(loadSessions().filter(session => session.id !== sessionId));
  renderSessionList();
}

function removeCurrentSession() {
  if (!state.currentSessionId) return;
  deleteSession(state.currentSessionId);
  state.currentSessionId = null;
}

function clampIndex(index, length) {
  const value = Number(index);
  if (!Number.isInteger(value)) return 0;
  return Math.min(Math.max(value, 0), Math.max(length - 1, 0));
}

function startTest(testId, initialSectionIndex = 0, options = {}) {
  const test = tests.find(item => item.id === testId);
  state.selectedTest = cloneTest(test);
  state.currentSessionId = null;
  state.currentSectionIndex = 0;
  state.currentQuestionIndex = 0;
  state.answers = {};
  state.marked = {};
  state.sectionTimers = state.selectedTest.sections.map(section => section.minutes * 60);
  state.realMode = Boolean(options.realMode);
  state.testInProgress = true;
  state.currentResultSaved = false;
  state.completedSections = new Set();
  state.reviewQuestionId = null;
  showScreen("exam");
  startSection(initialSectionIndex);
}

function cloneTest(test) {
  return JSON.parse(JSON.stringify(test));
}

function startSection(sectionIndex) {
  clearInterval(state.timerId);
  state.currentSectionIndex = sectionIndex;
  state.currentQuestionIndex = 0;
  state.timerPaused = false;
  startTimer();
  renderExam();
}

function startTimer() {
  clearInterval(state.timerId);
  if (getRemainingSeconds() <= 0) {
    state.timerPaused = true;
    renderTimer();
    return;
  }
  state.timerId = setInterval(() => {
    if (state.timerPaused) return;
    state.sectionTimers[state.currentSectionIndex] -= 1;
    if (getRemainingSeconds() <= 0) {
      state.sectionTimers[state.currentSectionIndex] = 0;
      renderTimer();
      finishSection();
      return;
    }
    renderTimer();
  }, 1000);
  renderTimer();
}

function getRemainingSeconds() {
  return getSectionRemainingSeconds(state.currentSectionIndex);
}

function getSectionRemainingSeconds(sectionIndex) {
  return Math.max(0, state.sectionTimers[sectionIndex] ?? 0);
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function pauseTimer() {
  if (state.realMode && state.testInProgress) return;
  state.timerPaused = true;
  renderTimer();
}

function resumeTimer() {
  if (state.realMode && state.testInProgress) return;
  state.timerPaused = false;
  renderTimer();
}

function renderTimer() {
  const remainingSeconds = getRemainingSeconds();
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  els.timer.textContent = formattedTime;
  els.timer.classList.toggle("warning", remainingSeconds <= 120);
  els.pauseTimer.disabled = state.realMode || state.timerPaused || remainingSeconds === 0;
  els.resumeTimer.disabled = state.realMode || !state.timerPaused || remainingSeconds === 0;
}

function renderExam() {
  const section = getCurrentSection();
  const question = getCurrentQuestion();
  els.examScreen.classList.toggle("real-mode", state.realMode);
  els.activeTestName.textContent = state.selectedTest.name;
  els.sectionTitle.textContent = section.title;
  els.timerSection.textContent = `${section.label} Timer`;
  els.examModeBadge.textContent = state.realMode ? "Real mode" : "Practice";
  els.realModeCopy.classList.toggle("hidden", !state.realMode);
  els.progressCopy.textContent = `Question ${state.currentQuestionIndex + 1} of ${section.questions.length}`;
  els.questionType.textContent = question.subtype;
  showText(els.questionHeading, question.prompt, question);
  els.hintPanel.classList.add("hidden");
  showText(els.hintPanel, question.hint, question);
  renderSectionNav();
  renderQuestionNav();
  renderQuestionContent(question);
  renderAnswerArea(question);
  renderQuestionActions();
  renderTimer();
}

function renderSectionNav() {
  els.sectionNav.innerHTML = "";
  state.selectedTest.sections.forEach((section, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = index === state.currentSectionIndex ? "current" : "";
    button.disabled = state.realMode && index !== state.currentSectionIndex;
    const status = state.completedSections.has(index) ? "Completed" : formatTime(getSectionRemainingSeconds(index));
    button.innerHTML = `${section.label}<span>${section.count} ${section.count === 1 ? "task" : "questions"} | ${status}</span>`;
    button.addEventListener("click", () => {
      if (state.realMode) return;
      if (index === state.currentSectionIndex) return;
      startSection(index);
    });
    item.appendChild(button);
    els.sectionNav.appendChild(item);
  });
}

function renderQuestionNav() {
  const section = getCurrentSection();
  els.questionNav.innerHTML = "";
  section.questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(index + 1);
    button.classList.toggle("current", index === state.currentQuestionIndex);
    button.classList.toggle("answered", hasAnswer(question.id));
    button.classList.toggle("marked", Boolean(state.marked[question.id]));
    button.addEventListener("click", () => {
      state.currentQuestionIndex = index;
      renderExam();
    });
    els.questionNav.appendChild(button);
  });
}

function renderQuestionContent(question) {
  els.questionContent.innerHTML = "";
  const directions = document.createElement("p");
  directions.className = "directions";
  directions.textContent = question.directions;
  els.questionContent.appendChild(directions);

  if (question.passage) {
    const passage = document.createElement("div");
    passage.className = "passage";
    question.passage.forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      passage.appendChild(paragraph);
    });
    els.questionContent.appendChild(passage);
  }

  if (question.images) {
    els.questionContent.appendChild(renderImages(question.images));
  }

  if (question.quantityA && question.quantityB) {
    const grid = document.createElement("div");
    grid.className = "quantity-grid";
    grid.innerHTML = `
      <div><strong>Quantity A</strong><span>${question.math ? renderMath(question.quantityA) : escapeHtml(question.quantityA)}</span></div>
      <div><strong>Quantity B</strong><span>${question.math ? renderMath(question.quantityB) : escapeHtml(question.quantityB)}</span></div>
    `;
    els.questionContent.appendChild(grid);
  }

  if (question.dataTable) {
    els.questionContent.appendChild(renderDataTable(question.dataTable));
  }

  if (question.dataGraph) {
    els.questionContent.appendChild(renderDataGraph(question.dataGraph));
  }
}

function renderDataTable(dataTable) {
  const wrapper = document.createElement("div");
  wrapper.className = "table-wrap";
  const table = document.createElement("table");
  const caption = document.createElement("caption");
  caption.textContent = dataTable.caption;
  table.appendChild(caption);
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  dataTable.headers.forEach(header => {
    const th = document.createElement("th");
    th.textContent = header;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  dataTable.rows.forEach(row => {
    const tr = document.createElement("tr");
    row.forEach(cell => {
      const td = document.createElement("td");
      td.textContent = cell;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrapper.appendChild(table);
  return wrapper;
}

function renderDataGraph(dataGraph) {
  const wrapper = document.createElement("div");
  wrapper.className = "graph-wrap";
  const caption = document.createElement("p");
  caption.className = "graph-caption";
  caption.textContent = dataGraph.caption || "Graph";
  const frame = document.createElement("div");
  frame.className = "graph-frame";
  if (dataGraph.type === "coordinate") {
    frame.innerHTML = buildCoordinateGraphSvg(dataGraph);
  } else if (dataGraph.type === "line") {
    frame.innerHTML = buildLineGraphSvg(dataGraph);
  } else {
    frame.innerHTML = buildBarGraphSvg(dataGraph);
  }
  wrapper.append(caption, frame);
  return wrapper;
}

function buildBarGraphSvg(dataGraph) {
  const bars = dataGraph.bars || [];
  const width = 420;
  const height = 260;
  const left = 48;
  const right = 18;
  const top = 18;
  const bottom = 42;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxValue = Math.max(...bars.map(bar => bar.value), 1);
  const barGap = 16;
  const barWidth = bars.length ? (plotWidth - barGap * (bars.length - 1)) / bars.length : plotWidth;
  const axisY = top + plotHeight;
  const barMarkup = bars.map((bar, index) => {
    const barHeight = plotHeight * (bar.value / maxValue);
    const x = left + index * (barWidth + barGap);
    const y = axisY - barHeight;
    return `
      <rect class="graph-bar" x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4"></rect>
      <text x="${x + barWidth / 2}" y="${axisY + 20}" text-anchor="middle">${escapeHtml(bar.label)}</text>
      <text x="${x + barWidth / 2}" y="${y - 6}" text-anchor="middle">${formatNumber(bar.value)}</text>
    `;
  }).join("");
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(dataGraph.caption || "Bar graph")}">
      <line class="graph-axis" x1="${left}" y1="${axisY}" x2="${width - right}" y2="${axisY}"></line>
      <line class="graph-axis" x1="${left}" y1="${top}" x2="${left}" y2="${axisY}"></line>
      <text class="graph-axis-label" x="12" y="${top + 12}">${escapeHtml(dataGraph.yLabel || "")}</text>
      ${barMarkup}
    </svg>
  `;
}

function buildLineGraphSvg(dataGraph) {
  const points = dataGraph.points || [];
  const width = 430;
  const height = 260;
  const left = 50;
  const right = 20;
  const top = 20;
  const bottom = 44;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const values = points.map(point => point.value);
  const minValue = Math.min(...values, 0);
  const maxValue = Math.max(...values, 1);
  const span = Math.max(maxValue - minValue, 1);
  const axisY = top + plotHeight;
  const xFor = index => points.length === 1 ? left + plotWidth / 2 : left + (plotWidth * index) / (points.length - 1);
  const yFor = value => axisY - ((value - minValue) / span) * plotHeight;
  const polyline = points.map((point, index) => `${xFor(index)},${yFor(point.value)}`).join(" ");
  const markerMarkup = points.map((point, index) => {
    const x = xFor(index);
    const y = yFor(point.value);
    return `
      <circle class="graph-point" cx="${x}" cy="${y}" r="4"></circle>
      <text x="${x}" y="${axisY + 20}" text-anchor="middle">${escapeHtml(point.label)}</text>
      <text x="${x}" y="${y - 9}" text-anchor="middle">${formatNumber(point.value)}</text>
    `;
  }).join("");
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(dataGraph.caption || "Line graph")}">
      <line class="graph-axis" x1="${left}" y1="${axisY}" x2="${width - right}" y2="${axisY}"></line>
      <line class="graph-axis" x1="${left}" y1="${top}" x2="${left}" y2="${axisY}"></line>
      <text class="graph-axis-label" x="12" y="${top + 12}">${escapeHtml(dataGraph.yLabel || "")}</text>
      <polyline class="graph-line" points="${polyline}"></polyline>
      ${markerMarkup}
    </svg>
  `;
}

function buildCoordinateGraphSvg(dataGraph) {
  const points = dataGraph.points || [];
  const width = 430;
  const height = 300;
  const left = 44;
  const right = 20;
  const top = 18;
  const bottom = 38;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const xMin = dataGraph.xMin ?? 0;
  const xMax = dataGraph.xMax ?? 10;
  const yMin = dataGraph.yMin ?? 0;
  const yMax = dataGraph.yMax ?? 10;
  const xFor = value => left + ((value - xMin) / (xMax - xMin)) * plotWidth;
  const yFor = value => top + ((yMax - value) / (yMax - yMin)) * plotHeight;
  const ticksX = graphTicks(xMin, xMax);
  const ticksY = graphTicks(yMin, yMax);
  const pointByLabel = Object.fromEntries(points.map(point => [point.label, point]));
  const gridX = ticksX.map(value => `<line class="graph-grid" x1="${xFor(value)}" y1="${top}" x2="${xFor(value)}" y2="${top + plotHeight}"></line>`).join("");
  const gridY = ticksY.map(value => `<line class="graph-grid" x1="${left}" y1="${yFor(value)}" x2="${left + plotWidth}" y2="${yFor(value)}"></line>`).join("");
  const labelsX = ticksX.map(value => `<text x="${xFor(value)}" y="${top + plotHeight + 18}" text-anchor="middle">${value}</text>`).join("");
  const labelsY = ticksY.map(value => `<text x="${left - 10}" y="${yFor(value) + 4}" text-anchor="end">${value}</text>`).join("");
  const segments = (dataGraph.segments || []).map(segment => {
    const from = pointByLabel[segment[0]];
    const to = pointByLabel[segment[1]];
    if (!from || !to) return "";
    return `<line class="graph-segment" x1="${xFor(from.x)}" y1="${yFor(from.y)}" x2="${xFor(to.x)}" y2="${yFor(to.y)}"></line>`;
  }).join("");
  const pointMarkup = points.map(point => `
    <circle class="graph-point" cx="${xFor(point.x)}" cy="${yFor(point.y)}" r="4"></circle>
    <text class="graph-point-label" x="${xFor(point.x) + 8}" y="${yFor(point.y) - 8}">${escapeHtml(point.label)} (${point.x}, ${point.y})</text>
  `).join("");
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(dataGraph.caption || "Coordinate graph")}">
      ${gridX}
      ${gridY}
      <line class="graph-axis" x1="${left}" y1="${top + plotHeight}" x2="${left + plotWidth}" y2="${top + plotHeight}"></line>
      <line class="graph-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top + plotHeight}"></line>
      ${labelsX}
      ${labelsY}
      <text class="graph-axis-label" x="${left + plotWidth - 10}" y="${height - 8}">${escapeHtml(dataGraph.xLabel || "x")}</text>
      <text class="graph-axis-label" x="12" y="${top + 12}">${escapeHtml(dataGraph.yLabel || "y")}</text>
      ${segments}
      ${pointMarkup}
    </svg>
  `;
}

function graphTicks(min, max) {
  const range = max - min;
  const step = range <= 10 ? 1 : range <= 20 ? 2 : 5;
  const ticks = [];
  for (let value = Math.ceil(min / step) * step; value <= max; value += step) {
    ticks.push(value);
  }
  return ticks;
}

function renderAnswerArea(question) {
  els.answerArea.innerHTML = "";
  if (question.type === "numeric") {
    const input = document.createElement("input");
    input.className = "numeric-input";
    input.type = "text";
    input.inputMode = "decimal";
    input.value = state.answers[question.id] || "";
    input.setAttribute("aria-label", "Numeric answer");
    input.addEventListener("input", event => {
      state.answers[question.id] = event.target.value;
      renderQuestionNav();
    });
    els.answerArea.appendChild(input);
    return;
  }

  if (question.type === "blanks") {
    renderBlanks(question);
    return;
  }

  question.choices.forEach(choice => {
    const label = document.createElement("label");
    label.className = "choice-label";
    const input = document.createElement("input");
    input.type = question.type === "multiple" ? "checkbox" : "radio";
    input.name = question.id;
    input.value = choiceValue(choice, question);
    input.checked = isChoiceSelected(question, input.value);
    input.addEventListener("change", () => updateChoiceAnswer(question, input.value, input.checked));
    const span = document.createElement("span");
    showText(span, choice, question);
    label.append(input, span);
    els.answerArea.appendChild(label);
  });
}

function renderBlanks(question) {
  const grid = document.createElement("div");
  grid.className = "blank-grid";
  question.blanks.forEach((column, blankIndex) => {
    const group = document.createElement("fieldset");
    group.className = "blank-column";
    const legend = document.createElement("legend");
    legend.textContent = `Blank (${["i", "ii", "iii"][blankIndex]})`;
    group.appendChild(legend);
    column.forEach(choice => {
      const label = document.createElement("label");
      label.className = "choice-label";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `${question.id}-${blankIndex}`;
      input.value = choice;
      input.checked = (state.answers[question.id] || [])[blankIndex] === choice;
      input.addEventListener("change", () => {
        const next = question.blanks.map((_, i) => (state.answers[question.id] || [])[i] || "");
        next[blankIndex] = choice;
        state.answers[question.id] = next;
        renderQuestionNav();
      });
      const span = document.createElement("span");
      span.textContent = choice;
      label.append(input, span);
      group.appendChild(label);
    });
    grid.appendChild(group);
  });
  els.answerArea.appendChild(grid);
}

function choiceValue(choice, question) {
  if (question.subtype === "Quantitative Comparison") return choice.slice(0, 1);
  return choice;
}

function isChoiceSelected(question, value) {
  const answer = state.answers[question.id];
  if (question.type === "multiple") return Array.isArray(answer) && answer.includes(value);
  return answer === value;
}

function updateChoiceAnswer(question, value, checked) {
  if (question.type === "multiple") {
    const existing = Array.isArray(state.answers[question.id]) ? [...state.answers[question.id]] : [];
    let next = checked ? [...existing, value] : existing.filter(item => item !== value);
    if (question.maxSelections && next.length > question.maxSelections) {
      next = next.slice(1);
    }
    state.answers[question.id] = next;
  } else {
    state.answers[question.id] = value;
  }
  renderAnswerArea(question);
  renderQuestionNav();
}

function renderQuestionActions() {
  const section = getCurrentSection();
  const question = getCurrentQuestion();
  els.prevQuestion.disabled = state.currentQuestionIndex === 0;
  els.nextQuestion.textContent = state.currentQuestionIndex === section.questions.length - 1 ? "Last Question" : "Next";
  els.nextQuestion.disabled = state.currentQuestionIndex === section.questions.length - 1;
  els.markQuestion.textContent = state.marked[question.id] ? "Unmark" : "Mark";
  els.markQuestion.title = "Mark flags this question for review before finishing the section. It does not affect scoring.";
  els.markQuestion.setAttribute("aria-pressed", String(Boolean(state.marked[question.id])));
  els.exitTest.disabled = state.realMode && state.testInProgress;
}

function moveQuestion(direction) {
  const section = getCurrentSection();
  const next = state.currentQuestionIndex + direction;
  if (next < 0 || next >= section.questions.length) return;
  state.currentQuestionIndex = next;
  renderExam();
}

function toggleMarked() {
  const question = getCurrentQuestion();
  state.marked[question.id] = !state.marked[question.id];
  renderExam();
}

function toggleHint() {
  els.hintPanel.classList.toggle("hidden");
}

function finishSection() {
  clearInterval(state.timerId);
  state.completedSections.add(state.currentSectionIndex);
  const nextIndex = findNextUncompletedSection();
  if (nextIndex >= state.selectedTest.sections.length) {
    showSummary();
    return;
  }
  startSection(nextIndex);
}

function findNextUncompletedSection() {
  const sectionCount = state.selectedTest.sections.length;
  for (let offset = 1; offset <= sectionCount; offset += 1) {
    const index = (state.currentSectionIndex + offset) % sectionCount;
    if (!state.completedSections.has(index)) return index;
  }
  return sectionCount;
}

function showSummary() {
  clearInterval(state.timerId);
  state.testInProgress = false;
  removeCurrentSession();
  saveCurrentScore();
  showScreen("summary");
  els.summaryTestName.textContent = state.selectedTest.name;
  renderScoreCards();
  renderReviewList();
  const firstQuestion = flattenQuestions()[0];
  if (firstQuestion) showReviewDetail(firstQuestion.question.id);
}

function renderScoreCards() {
  const score = calculateCurrentScore();

  const { verbal, quant } = scaledScores(score);
  const cards = [];
  if (verbal) cards.push({ label: "Verbal (130 to 170)", value: verbal.score, note: describeScaled(verbal), raw: `Raw score ${score.verbalCorrect} of ${score.verbalTotal}` });
  if (quant) cards.push({ label: "Quant (130 to 170)", value: quant.score, note: describeScaled(quant), raw: `Raw score ${score.quantCorrect} of ${score.quantTotal}` });
  if (verbal && quant) cards.push({ label: "Combined (260 to 340)", value: verbal.score + quant.score, note: "Verbal plus Quant", raw: `Raw score ${score.correct} of ${score.total}` });
  els.scoreCards.innerHTML = cards.map(card => `
    <article class="score-card">
      <span>${card.label}</span>
      <strong>${card.value}</strong>
      <span>${card.raw}</span>
      <span>${card.note}</span>
    </article>
  `).join("");
  els.scoreCards.insertAdjacentHTML("beforeend", `<p class="score-note">Estimated from ETS practice test tables. The real test adapts to your first section, so an official score can differ.</p>`);
}

function calculateCurrentScore() {
  const all = flattenQuestions();
  const scored = all;
  const correct = scored.filter(item => isCorrect(item.question)).length;
  const verbal = scored.filter(item => item.section.id.startsWith("verbal"));
  const quant = scored.filter(item => item.section.id.startsWith("quant"));
  const verbalCorrect = verbal.filter(item => isCorrect(item.question)).length;
  const quantCorrect = quant.filter(item => isCorrect(item.question)).length;
  const accuracy = scored.length ? Math.round((correct / scored.length) * 100) : 0;
  const verbalAccuracy = verbal.length ? Math.round((verbalCorrect / verbal.length) * 100) : 0;
  const quantAccuracy = quant.length ? Math.round((quantCorrect / quant.length) * 100) : 0;

  return {
    correct,
    total: scored.length,
    accuracy,
    verbalCorrect,
    verbalTotal: verbal.length,
    verbalAccuracy,
    quantCorrect,
    quantTotal: quant.length,
    quantAccuracy
  };
}

function saveCurrentScore() {
  if (!state.selectedTest || state.currentResultSaved) return;
  const score = calculateCurrentScore();
  const history = loadScoreHistory();
  history.unshift({
    id: `${Date.now()}-${state.selectedTest.id}`,
    testId: state.selectedTest.id,
    testName: state.selectedTest.name,
    focus: state.selectedTest.focus,
    mode: state.realMode ? "Real" : "Practice",
    completedAt: new Date().toISOString(),
    ...score
  });
  saveScoreHistory(history.slice(0, 30));
  state.currentResultSaved = true;
  renderScoresDashboard();
}

function loadScoreHistory() {
  try {
    const raw = localStorage.getItem(SCORE_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveScoreHistory(history) {
  try {
    localStorage.setItem(SCORE_HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Score history is helpful, but the app should still work if storage is unavailable.
  }
}

function clearScoreHistory() {
  try {
    localStorage.removeItem(SCORE_HISTORY_KEY);
  } catch {
    saveScoreHistory([]);
  }
  renderScoresDashboard();
}

function renderScoresDashboard() {
  const history = loadScoreHistory();
  if (!history.length) {
    els.scoreOverview.innerHTML = `
      <article class="score-card">
        <span>Completed Tests</span>
        <strong>0</strong>
        <span>Finish a test to start tracking scores.</span>
      </article>
      <article class="score-card">
        <span>Best Verbal</span>
        <strong>--</strong>
        <span>No score history yet</span>
      </article>
      <article class="score-card">
        <span>Best Quant</span>
        <strong>--</strong>
        <span>No score history yet</span>
      </article>
      <article class="score-card">
        <span>Real Mode Runs</span>
        <strong>0</strong>
        <span>Optional strict mode</span>
      </article>
    `;
    els.scoreTrendChart.innerHTML = `<div class="empty-state">Complete tests to draw your score trend.</div>`;
    els.sectionBarChart.innerHTML = `<div class="empty-state">Verbal and quant averages will appear here.</div>`;
    els.scoreHistory.innerHTML = `<div class="empty-state">No completed tests saved yet.</div>`;
    return;
  }

  const scaled = history.map(scaledScores);
  const best = measure => Math.max(...scaled.map(item => item[measure] ? item[measure].score : 0)) || "--";
  const realRuns = history.filter(item => item.mode === "Real").length;
  const latest = history[0];

  els.scoreOverview.innerHTML = `
    <article class="score-card">
      <span>Completed Tests</span>
      <strong>${history.length}</strong>
      <span>${realRuns} in real mode</span>
    </article>
    <article class="score-card">
      <span>Best Verbal</span>
      <strong>${best("verbal")}</strong>
      <span>Estimated, 130 to 170</span>
    </article>
    <article class="score-card">
      <span>Best Quant</span>
      <strong>${best("quant")}</strong>
      <span>Estimated, 130 to 170</span>
    </article>
    <article class="score-card">
      <span>Latest Test</span>
      <strong class="score-pair">${scoreText(latest)}</strong>
      <span>${escapeHtml(latest.testName)} | ${escapeHtml(latest.mode)}</span>
    </article>
  `;
  renderScoreTrendChart(history);
  renderSectionBarChart(history);
  renderScoreHistory(history);
}

function scoreText(item) {
  const { verbal, quant } = scaledScores(item);
  return [verbal && `V ${verbal.score}`, quant && `Q ${quant.score}`].filter(Boolean).join(", ");
}

function renderScoreTrendChart(history) {
  const data = history.slice(0, 8).reverse().map(scaledScores);
  const width = 520;
  const height = 230;
  const left = 40;
  const right = 24;
  const top = 26;
  const bottom = 20;
  const xAt = index => data.length === 1 ? width / 2 : left + 16 + (index / (data.length - 1)) * (width - left - right - 16);
  const yAt = score => top + ((170 - score) / 40) * (height - top - bottom);
  const grid = [130, 140, 150, 160, 170].map(score => `
    <line class="grid-line" x1="${left}" y1="${yAt(score)}" x2="${width - right}" y2="${yAt(score)}"></line>
    <text class="axis-text" x="${left - 8}" y="${yAt(score) + 4}" text-anchor="end">${score}</text>
  `).join("");
  const lines = ["verbal", "quant"].map(measure => {
    const other = measure === "verbal" ? "quant" : "verbal";
    const points = data.map((item, index) => item[measure] && {
      x: xAt(index),
      y: yAt(item[measure].score),
      score: item[measure].score,
      above: !item[other] || item[measure].score > item[other].score || (item[measure].score === item[other].score && measure === "quant")
    }).filter(Boolean);
    return `
      <g class="${measure}-line">
        <polyline points="${points.map(point => `${point.x},${point.y}`).join(" ")}"></polyline>
        ${points.map(point => `
          <circle cx="${point.x}" cy="${point.y}" r="4"></circle>
          <text x="${point.x}" y="${point.above ? point.y - 10 : point.y + 19}" text-anchor="middle">${point.score}</text>
        `).join("")}
      </g>
    `;
  }).join("");

  els.scoreTrendChart.innerHTML = `
    <div class="chart-key"><span class="verbal-key">Verbal</span><span class="quant-key">Quant</span></div>
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Estimated Verbal and Quant scores for recent tests">
      ${grid}
      ${lines}
    </svg>
  `;
}

function renderSectionBarChart(history) {
  const bars = [["Verbal", "verbal"], ["Quant", "quant"]].map(([label, measure]) => {
    const scores = history.map(item => scaledScores(item)[measure]).filter(Boolean).map(item => item.score);
    return { label, value: scores.length ? Math.round(scores.reduce((total, score) => total + score, 0) / scores.length) : null };
  });

  els.sectionBarChart.innerHTML = bars.map(bar => `
    <div class="bar-row">
      <span>${bar.label}</span>
      <div class="bar-track"><div style="width: ${bar.value === null ? 0 : ((bar.value - 130) / 40) * 100}%"></div></div>
      <strong>${bar.value ?? "--"}</strong>
    </div>
  `).join("") + `<p class="chart-note">Average estimated score. The bar runs from 130 to 170.</p>`;
}

function renderScoreHistory(history) {
  els.scoreHistory.innerHTML = history.slice(0, 8).map(item => {
    const date = new Date(item.completedAt);
    return `
      <article class="history-row">
        <div>
          <strong>${escapeHtml(item.testName)}</strong>
          <span>${escapeHtml(item.focus)} | ${escapeHtml(item.mode)} mode</span>
        </div>
        <span>${scoreText(item)}</span>
        <small>${Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString()}</small>
      </article>
    `;
  }).join("");
}

function renderReviewList() {
  els.reviewList.innerHTML = "";
  flattenQuestions().forEach((item, index) => {
    const status = getQuestionStatus(item.question);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "review-button";
    button.classList.toggle("active", item.question.id === state.reviewQuestionId);
    button.innerHTML = `
      <strong>${index + 1}</strong>
      <span>${item.section.label}: ${item.question.subtype}</span>
      <span class="status-pill ${status.className}">${status.label}</span>
    `;
    button.addEventListener("click", () => showReviewDetail(item.question.id));
    els.reviewList.appendChild(button);
  });
}

function moveReview(step) {
  const items = flattenQuestions();
  const next = items[items.findIndex(entry => entry.question.id === state.reviewQuestionId) + step];
  if (!next) return;
  showReviewDetail(next.question.id);
  const panel = document.getElementById("review-panel");
  if (panel.getBoundingClientRect().top < topbarHeight()) panel.scrollIntoView({ block: "start" });
}

document.getElementById("review-previous").addEventListener("click", () => moveReview(-1));
document.getElementById("review-next").addEventListener("click", () => moveReview(1));

// Height of the bar fixed to the top of the window, or 0 where the bar scrolls away
function topbarHeight() {
  const bar = document.querySelector(".topbar");
  return getComputedStyle(bar).position === "sticky" ? bar.offsetHeight : 0;
}

function placeReviewNav() {
  document.documentElement.style.setProperty("--topbar", `${topbarHeight()}px`);
}

window.addEventListener("resize", placeReviewNav);

function updateReviewNav() {
  placeReviewNav();
  const items = flattenQuestions();
  const index = items.findIndex(entry => entry.question.id === state.reviewQuestionId);
  document.getElementById("review-position").textContent = `Question ${index + 1} of ${items.length}`;
  document.getElementById("review-previous").disabled = index <= 0;
  document.getElementById("review-next").disabled = index >= items.length - 1;
}

function showReviewDetail(questionId) {
  state.reviewQuestionId = questionId;
  const item = flattenQuestions().find(entry => entry.question.id === questionId);
  if (!item) return;
  const { question, section } = item;
  const status = getQuestionStatus(question);
  const userAnswer = formatUserAnswer(question);
  const correctAnswer = formatCorrectAnswer(question);
  els.reviewDetail.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = `${section.label}: ${question.subtype}`;
  els.reviewDetail.appendChild(heading);

  if (question.difficulty) {
    const tag = document.createElement("p");
    tag.className = "eyebrow";
    tag.textContent = question.source ? `${question.topic} | ${question.source}` : `${question.difficulty} | ${question.topic}`;
    els.reviewDetail.appendChild(tag);
  }

  const prompt = document.createElement("p");
  prompt.className = "review-prompt";
  showText(prompt, question.prompt, question);
  els.reviewDetail.appendChild(prompt);

  if (question.passage) {
    const passage = document.createElement("div");
    passage.className = "passage";
    question.passage.forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      passage.appendChild(paragraph);
    });
    els.reviewDetail.appendChild(passage);
  }

  if (question.images) {
    els.reviewDetail.appendChild(renderImages(question.images));
  }

  if (question.quantityA && question.quantityB) {
    const grid = document.createElement("div");
    grid.className = "quantity-grid";
    grid.innerHTML = `
      <div><strong>Quantity A</strong><span>${question.math ? renderMath(question.quantityA) : escapeHtml(question.quantityA)}</span></div>
      <div><strong>Quantity B</strong><span>${question.math ? renderMath(question.quantityB) : escapeHtml(question.quantityB)}</span></div>
    `;
    els.reviewDetail.appendChild(grid);
  }

  if (question.dataTable) {
    els.reviewDetail.appendChild(renderDataTable(question.dataTable));
  }

  if (question.dataGraph) {
    els.reviewDetail.appendChild(renderDataGraph(question.dataGraph));
  }

  const pair = document.createElement("div");
  pair.className = "answer-pair";
  pair.innerHTML = `
    <div><strong>Status</strong><br><span class="status-pill ${status.className}">${status.label}</span></div>
    <div><strong>Your answer</strong><br>${question.math ? renderMath(userAnswer) : escapeHtml(userAnswer)}</div>
    <div><strong>Correct answer</strong><br>${question.math ? renderMath(correctAnswer) : escapeHtml(correctAnswer)}</div>
  `;
  els.reviewDetail.appendChild(pair);

  const solution = document.createElement("div");
  solution.innerHTML = `<h4>Solution</h4><p>${question.math ? renderMath(question.explanation) : escapeHtml(question.explanation)}</p>`;
  els.reviewDetail.appendChild(solution);
  renderReviewList();
  updateReviewNav();
}

function flattenQuestions() {
  if (!state.selectedTest) return [];
  return state.selectedTest.sections.flatMap(section =>
    section.questions.map(question => ({ section, question }))
  );
}

function getQuestionStatus(question) {
  if (isCorrect(question)) return { label: "Correct", className: "status-correct" };
  return { label: "Wrong", className: "status-wrong" };
}

function isCorrect(question) {
  const answer = state.answers[question.id];
  if (question.type === "numeric") {
    const user = parseNumeric(answer);
    const expected = parseNumeric(question.answer);
    return Number.isFinite(user) && Math.abs(user - expected) < 0.001;
  }
  if (question.type === "blanks") {
    return Array.isArray(answer) && question.answer.every((value, i) => answer[i] === value);
  }
  if (question.type === "multiple") {
    if (!Array.isArray(answer)) return false;
    return sorted(answer).join("|") === sorted(question.answer).join("|");
  }
  return answer === question.answer;
}

function parseNumeric(value) {
  if (typeof value !== "string") return NaN;
  const trimmed = value.trim().replace(/[$,\s]/g, "").replace(/\u2212/g, "-");
  if (!trimmed) return NaN;
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(trimmed)) {
    const [top, bottom] = trimmed.split("/").map(Number);
    return bottom === 0 ? NaN : top / bottom;
  }
  return Number(trimmed);
}

function sorted(values) {
  return [...values].map(String).sort((a, b) => a.localeCompare(b));
}

function hasAnswer(questionId) {
  const answer = state.answers[questionId];
  if (Array.isArray(answer)) return answer.length > 0;
  return answer !== undefined && String(answer).trim() !== "";
}

function formatUserAnswer(question) {
  const answer = state.answers[question.id];
  if (Array.isArray(answer)) return answer.length ? answer.map(value => value || "(blank)").join("; ") : "No answer";
  return answer === undefined || String(answer).trim() === "" ? "No answer" : String(answer);
}

function formatCorrectAnswer(question) {
  if (Array.isArray(question.answer)) return question.answer.join("; ");
  return String(question.answer);
}

function getCurrentSection() {
  return state.selectedTest.sections[state.currentSectionIndex];
}

function getCurrentQuestion() {
  return getCurrentSection().questions[state.currentQuestionIndex];
}

function showScreen(screen) {
  els.app.classList.toggle("exam-active", screen === "exam");
  els.startScreen.classList.toggle("hidden", screen !== "start");
  els.examScreen.classList.toggle("hidden", screen !== "exam");
  els.summaryScreen.classList.toggle("hidden", screen !== "summary");
  if (screen === "start") {
    renderSessionList();
    renderScoresDashboard();
  }
}

function exitToStart() {
  if (state.realMode && state.testInProgress) return;
  if (state.testInProgress) saveCurrentSession();
  clearInterval(state.timerId);
  state.selectedTest = null;
  state.currentSessionId = null;
  state.realMode = false;
  state.testInProgress = false;
  state.currentResultSaved = false;
  showScreen("start");
  activatePanel("sessions-panel");
}

function retakeCurrentTest() {
  const testId = state.selectedTest ? state.selectedTest.id : "test-1";
  startTest(testId, 0, { realMode: state.realMode });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

init();

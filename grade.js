//grade.js-ქულის შეფასების პროგრამა (0-დან 100_მდე)
const score = 100; 
let grade;
// 1. if / else if / else ჯაჭვი (უმაღლესიდან ქვემოთ)
if (score >= 91) {
    grade = "A"
} else if (score >= 81) {
    grade = "B"
} else if (score >= 71) { 
    grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}
// 2. Ternnary ოპერატორი 
const status = score >= 51 ? "passed" : "not passed";
// 3. Switch 
let message;

switch (grade) {
  case "A":
    message = "შესანიშნავი შედეგია!";
    break;
  case "B":
    message = "ძალიან კარგი ნამუშევარია!";
    break;
  case "C":
    message = "კარგია, მაგრამ მეტი შეგიძლია.";
    break;
  case "D":
    message = "დამაკმაყოფილებელია.";
    break;
  case "E":
    message = "საკმარისია ჩასაბარებლად.";
    break;
  case "F":
    message = "სამწუხაროდ, ვერ ჩააბარე. სცადე თავიდან.";
    break;
  default:
    message = "არასწორი შეფასება.";
}
// შედეგების დაბეჭდვა ტერმინალში
console.log(`ქულა: ${score}`);
console.log(`შეფასება: ${grade}`);
console.log(`სტატუსი: ${status}`);
console.log(`შეტყობინება: ${message}`);
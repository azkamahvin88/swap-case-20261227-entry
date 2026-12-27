import fs from "fs";
const [id] = fs.readdirSync("/input");
fs.writeFileSync("/output/" + id, fs.readFileSync("/input/" + id).map(b => (b | 32) > 96 && (b | 32) < 123 ? b ^ 32 : b));

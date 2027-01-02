import fs from "fs";
import { open, read, close } from "fs";
import { square, cube } from "./math.js";

let res = square(2) + cube(3);
console.log(res);

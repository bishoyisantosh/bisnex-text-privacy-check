const {maskText}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
let a=maskText("abc@example.com +91 98765 43210 192.0.2.10",{email:true,phone:true,ip:true});check(a.counts.email===1&&a.counts.phone===1&&a.counts.ip===1);check(maskText("abc@example.com",{email:false}).text==="abc@example.com");
console.log("Passed "+count+" assertions.");

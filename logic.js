"use strict";
function maskText(input,opts){let counts={email:0,phone:0,ip:0};let text=input;const replace=(key,re,marker)=>{if(opts[key])text=text.replace(re,()=>{counts[key]++;return marker;});};replace("email",/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,"[EMAIL REDACTED]");replace("ip",/\b(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}\b/g,"[IP REDACTED]");replace("phone",/(?<!\d)(?:(?:\+91|91)[ -]?)?[6-9]\d{4}[ -]?\d{5}(?!\d)/g,"[MOBILE REDACTED]");return {text,counts};}
if(typeof module!=="undefined"&&module.exports)module.exports={maskText};

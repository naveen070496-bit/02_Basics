let isverified = false;
let isloggedin = true;
let haspaymenttoken = true;
let isguest = true;

if (isverified && isloggedin && haspaymenttoken) {console.log('grant access to paid course')}
else if (isguest) {console.log('grant access to free course')}              
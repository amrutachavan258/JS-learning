const accountId = 1 // accountId = 2 // This will throw an error because accountId is a constant and cannot be reassigned
let accountEmail = "amruta@gmail.com"
var accountPassword = "123456"
/*prefer not to use var because it has function scope and can lead to unexpected behavior.
 Use let for variables that may change and const for variables that should not change.*/
accountCity = "Pune"
let accountState;
/* accountState is declared but not initialized, so it will be undefined */
accountEmail = "arau@gmail.com"
accountPassword = "654321"
accountCity = "Mumbai"
console.table([accountEmail, accountPassword, accountCity]);
console.log(accountId);

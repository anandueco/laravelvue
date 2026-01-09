// resources/js/custom/common.js

// Example: global function
export function showAlert(message) {
    alert(message);
}

// Example: run immediately
console.log("Common JS loaded");

// Example: attach to window to be accessible globally
window.myGlobalFunction = function() {
    console.log("This is a global function!");
}

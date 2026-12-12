// ===== Part 1 of the session: string methods recap (open the console) =====
var x = "  Hello World, I am learning JavaScript World  ";
console.log("length:", x.length);
console.log("indexOf('o', 3):", x.indexOf("o", 3));
console.log("lastIndexOf('l'):", x.lastIndexOf("l"));
console.log("search('l'):", x.search("l"));
console.log("includes('z'):", x.includes("z"));
console.log("slice(-12, -7):", x.slice(-12, -7));
console.log("substring(6, 11):", x.substring(6, 11));
console.log("substr(6, 5):", x.substr(6, 5));
console.log("toUpperCase:", x.toUpperCase());
console.log("toLowerCase:", x.toLowerCase());
console.log("replace(/world/ig):", x.replace(/world/ig, "ahmed"));   // i = ignore case, g = all matches
console.log("charAt(6):", x.charAt(6));
console.log("trim:", "[" + x.trim() + "]");

// ===== Part 2: validating the register form with string methods =====
function validateValue() {
  var user = document.getElementById("user").value;
  var email = document.getElementById("email").value;
  var pass = document.getElementById("pass").value;
  var confirm = document.getElementById("confirm").value;
  var result = document.getElementById("result");

  function show(msg) {
    result.innerHTML = msg;
    result.classList.remove("d-none");
    return false;                       // stop the form from being submitted
  }

  if (user == "" && email == "" && pass == "" && confirm == "") {
    return show("Enter Data");
  } else if (user.length < 5 || user.length > 15) {
    return show("Enter 5-15 character in Name");
  } else if (email.indexOf("@", 1) == -1 || email.indexOf(".") == -1) {
    // there must be an @ that is not the first character, and a dot
    return show("Enter Valid Email");
  } else if (pass.length < 8) {
    return show("Weak Password (8 characters at least)");
  } else if (pass != confirm) {
    return show("Password does not match");
  }
  return true;                          // everything is fine → go to success.html
}

// success page: read ?user= from the URL (form uses method="get" so this works without a server)
var nameSpan = document.getElementById("welcomeName");
if (nameSpan) {
  var u = new URLSearchParams(location.search).get("user");
  if (u) nameSpan.textContent = u;
}

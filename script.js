function checkPassword() {
  const input = document.getElementById('password').value;
  if (input === "12345") {
    alert("Door Opened!");
  } else {
    alert("Wrong password. Try again!");
  }
}

function mathRiddle() {
  const answer = prompt("What's 3 × 7 + 1?");
  if (answer === "22") {
    alert("Correct! You solved the riddle!");
  } else {
    alert("Wrong answer! Try again later.");
  }
}
function mathRiddle2(){
  const answer  =promt("what's 5×8-5?");
  if(answer==="35"){
    alert("correct! you  solved the riddle");
  }else{
    alert("wrong Answer!Try again later.");
  }
}

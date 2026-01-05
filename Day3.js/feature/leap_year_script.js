let yr = 2100;

if ((yr % 4 === 0 && yr % 100 !== 0) || (yr % 400 === 0))
    console.log("Leap Year");
else
    console.log("Not a Leap Year");

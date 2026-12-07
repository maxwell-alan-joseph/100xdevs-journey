//Group people by city
//expected out put = {Delhi: ["A", "c"], Mumbai : ["B"]}
let input = [
    { name: "A", city: "Delhi" },
    { name: "B", city: "Mumbai" },
    { name: "C", city: "Delhi" }
  ]
  let ans = []

  console.log(input[0].name);
  console.log(input[0].city)
  
  for (let i = 0; i < input.length; i++) {
    let key = input[i];
    if ( ans[key] === undefined) {
        ans[key] = ans[key] 
    }
  }


  console.log(ans)
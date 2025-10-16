export  function handler(req, res) {
  console.log(x);
  let x = "Debug";
  res.status(200).json({ message: x });
}
export  function handler1(req, res) {
  let x = "Debug";
  console.log(x); 
  res.status(200).json({ message: x });
}
// return{}


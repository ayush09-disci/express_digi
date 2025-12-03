import express from "express";

const app = express();
const port = 3000;
const hostname = "127.0.0.1";
app.use(express.json());

let teaData = [];
let teaIndex = 1;

//post teas
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = {
    id: teaIndex++,
    name: name,
    price: price,
  };
  teaData.push(newTea);
  res.status(201).send(newTea);
});

// get all tea
app.get("/teas", (req, res) => {
  res.status(201).send(teaData);
});

//get tea by id
app.get("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("Tea not found!..");
  }
  res.status(201).send(tea);
});

//update the tea
app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("Tea not found!..");
  }
  // update data
  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;

  res.status(201).send(tea);
});

//delete tea with id
app.delete("/teas/:id", (req, res) => {
  const teaIndex = teaData.findIndex((t) => t.id === parseInt(req.params.id));
  if (teaIndex === -1) {
    return res.status(404).send(`Tea with id ${req.params.id} not found`);
  }
  teaData.splice(teaIndex, 1);
  res.status(200).send("Successfully Deleted");
});

app.listen(port, hostname, () => {
  console.log(`Server is listening at port : http://${hostname}:${port}`);
});

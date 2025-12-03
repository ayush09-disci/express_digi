import "dotenv/config";
import express from "express";

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;
let teaData = [];
let teaIndex = 1;

//add the teas
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = {
    id: teaIndex++,
    name,
    price,
  };
  teaData.push(newTea);
  res.status(200).send(newTea);
});

//get all the tea
app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});

//get the tead with index
app.get("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    res.status(404).send("Cant find the tea");
  }
  res.status(200).send(tea);
});

//update tea with index
app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    res.status(404).send("Cant find the tea");
  }
  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;
  res.status(200).send(tea);
});

// delete tea with index
app.delete("/teas/:id", (req, res) => {
  const teaId = teaData.findIndex((t) => t.id === parseInt(req.params.id));
  if (teaId === -1) {
    return res.status(404).send("Cant find index");
  }
  teaData.splice(teaId, 1);
  res.status(200).send(teaData);
});

app.listen(port, () => {
  console.log(`Server is Listening at port : ${port}`);
});

//import express from "express";

// const app = express();
// app.use(express.json());
// const port = 3000;

// let teaData = [];
// let teaID = 1;

// // add a new tea
// app.post("/teas", (req, res) => {
//   const { name, price } = req.body;
//   const newTea = {
//     id: teaID++,
//     name,
//     price,
//   };
//   teaData.push(newTea);
//   res.status(200).send(newTea);
// });

// // get all teas
// app.get("/teas", (req, res) => {
//   res.status(200);
//   res.send(teaData);
// });

// // get tea with id
// app.get("/teas/:id", (req, res) => {
//   const tea = teaData.find((t) => t.id === parseInt(req.params.id));
//   if (!tea) {
//     return res.status(404).send("Cant find tea");
//   }
//   res.status(200).send(tea);
// });

// // update tea with id
// app.put("/teas/:id", (req, res) => {
//   const tea = teaData.find((t) => t.id === parseInt(req.params.id));
//   if (!tea) {
//     return res.status(404).send("Cant find tea");
//   }
//   const { name, price } = req.body;
//   tea.name = name;
//   tea.price = price;
//   res.status(200).send(tea);
// });

// // delete the tea with id
// app.delete("/teas/:id", (req, res) => {
//   const teaIndex = teaData.findIndex((t) => t.id === parseInt(req.params.id));
//   if (teaIndex === -1) {
//     return res.status(404).send("Cant find tea");
//   }
//   teaData.splice(teaIndex, 1);
//   return res.status(204).send("deleted");
// });

// app.listen(port, () => {
//   console.log(`Server is listening at port : ${port}`);
// });

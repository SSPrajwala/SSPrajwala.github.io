db.employees.updateOne({ email: "john@gmail.com" }, { $set: { salary: 1500 } });

db.employees.updateOne({ email: "abc@gmail.com" }, { $set: { salary: 1000 } }); //abc@gmail.com is not theer so nothing hapens.

db.employees.updateOne(
  { email: "abc@gmail.com" },
  { $set: { salary: 1000 } },
  { upsert: true }, //up--update  sert---insert  so abc@gmail.com will be inserted with salary column
);

db.employees.updateOne({ email: "abc@gmail.com" }, { $set: { name: "ABC" } });

db.employees.updateOne(
  { email: "abc@gmail.com" },
  { $set: { name: "ABC" } },
  { upsert: true },
);

db.employees.deleteOne({
  email: "abc@gmail.com",
}); //delete the document with email abc@gmail.com

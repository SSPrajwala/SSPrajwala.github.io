db.employees.find();
db.employees.findOne();
db.employees.find().skip(1);
db.employees.find().skip(3);
db.employees.find().limit(2);

db.employees.find({ department: "HR" }, { name: 1 });

db.employees.find({ department: "HR" }, {});

db.employees.find({ department: "HR" }, { name: 1, email: 1, salary: 1 });

db.employees.find({}, { name: 1 });

db.employees.find({ department: "HR" }, { _id: 0, name: True });

db.employees.find().sort({ name: 1 }); //acending order
db.employees.find().sort({ name: -1 }); //descending order

db.employees.find({}, { _id: 0, name: 1 }).sort({ name: 1 });

db.employees.find({}, { _id: 0, name: 1 }).sort({ name: 1 }).limit(3);

db.employees.find({}, { _id: 0, name: 1 }).sort({ name: 1 }).limit(3).skip(1);

db.employees.find({ salary: 3000 }, {});

db.employees.find({ salary: { $gt: 3000 } }, {});

db.employees.find({ salary: { $lt: 3000 } }, {});

db.employees.find({ salary: { $lte: 3000 } }, {});

db.employees.find({ salary: { $gte: 3000 } }, {});

db.employees.find({ salary: { $lt: 5000 }, department: "HR" }, {});

db.employees.find(
  { salary: { $lt: 5000 }, department: "HR" },
  { _id: 0, name: 1, email: 1 },
);
//Alt+Shift+F-----> will format everything


db.employees.find({department:{$ne:"HR"}},{});

db.employees.find({department:{$eq:"HR"}},{});
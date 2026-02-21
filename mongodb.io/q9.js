db.employees.aggregate(
  { $match: { department: "HR" } },
);

db.employees.aggregate(
  { $project: { _id:1,name: 1 } },
);


db.employees.aggregate(
  { $match: { department: "HR" } },
  { $project: { _id:1,name: 1 } },
);

db.employees.aggregate(
    {
        $group:
        {
            _id:"$department",
            total:{ $sum: "$salary" }
        }
    }
)


db.employees.aggregate(
    { $sort:{name:1}},                    // this 1st sorts then limit  then will skip 1st one from what we limited pipeline  so only 2 documents as answer 
    { $limit:3 },
     { $skip:1},

 );


 db.employees.aggregate(
   { $sort:{name:1}},                  //this 1s t sorts then skip one and then limit 3  so 3 documents as answer 
    { $skip:1},
    { $limit:3 },

 );
 
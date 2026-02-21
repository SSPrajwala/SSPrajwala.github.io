db.employees.updateMany({}, { $set: { points: 0 } }); //no filter i.e for all documents it will create a new field points and give value 0 for all documents

db.employees.updateMany({ department: "IT" }, { $set: { points: 5 } });

db.employees.updateMany(
    {},
    {$inc:{points:1}}       //inc is increment operator and the points will be increment by 1

)  


db.employees.updateMany(
    {},
    {$rename:{"points":"score"}}
)

db.employees.updateMany(
    {},
    {$unset:{"score":""}}    //unset will remove the field score from the documents 

)


//if we want to delete the collection then 
db.employees.drop()

//if we want to delete database then
db.dropDatabase("kitsw")

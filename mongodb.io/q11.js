db.employees.find(
    {
    salary:{$gt:2000},   //by default and operator
    department:"HR"
    }
)


db.employees.find(
    {
        $or: [
            { salary : {$gt: 2000}},           //any one of the filter can be used
            {department: "HR"}
        ]
    }
);


db.employees.find(
    {
        $and: [
            { salary : {$gt: 2000}},
            {department: "HR"}
            
        ]
    },
    {name:1,email:1}   //only name and email displayed 
);


db.employees.find(
    {
        $and: [
            { salary : {$gt: 2000}},
            {department: "HR"}
            
        ]
    },
    {name:1,email:1}
);


db.employees.find(
    {
        $nor: [                          //nor is opposite of and i.e both conditions should be false
            { salary : {$gt: 2000}},
            {department: "HR"}
            
        ]
    },
    {name:1,email:1}
);


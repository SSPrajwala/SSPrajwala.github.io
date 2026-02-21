//Promise

const f1 =() => {
    return new Promise((resolve,reject) => {
        setTimeout(()=> {
            //resolve(5);
            reject("Something went wrong")
        },3000);
    });
};

const f2 = (x) => {
    console.log(x+10)

}

f1().then(a=>f2(a))
    .catch((err)=>console.log(err));



    //PRACTICAL SCENARIOS
    // 1.place order \___>- email should go only after proper order
    // 2.Send Email  /--->/
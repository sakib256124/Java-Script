function savetoDb(data) {
    return new Promise((resolve, reject)=>{
            let internetSpeed = Math.floor(Math.random()*10) + 1;
        if(internetSpeed>4){
            resolve("success : data was saved");
        } 
        else {
           reject("failure : weak signal "); 
        }
    });
}
//let request = savetoDb("apna college"); // request -> promise object
savetoDb("apna college")
.then((result)=>{   // if success then  done it
    console.log("data1 saved");
    console.log("result of promise: ", result);    
    return savetoDb("hello world");
     // first promiss success hole data1 saved dekhanor pore arekta promiss  nia setar output return dibe 1st then k
}).then((result)=>{
    console.log("data2 saved");
    console.log("result of promise: ", result);    
    savetoDb("shardha");
}).then((result)=>{
    console.log("data3 saved");
    console.log("result of promise: ", result);    

})
.catch((error)=>{ // if fail then done it 
    console.log("promise was rejected");
    console.log("error of promise: ", error);    
    
})
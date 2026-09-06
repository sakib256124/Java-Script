function savetoDb(data,success, failure) {
    let internetSpeed = Math.floor(Math.random()*10) + 1;
    if(internetSpeed > 4 ){
        success();
     }else{
        failure();
     }
}

savetoDb("apna college",()=>{
    console.log("your data was saved : ");
    savetoDb("hello world",()=>{
        console.log("success 2: data2  saved");
        savetoDb("shradha",()=>{
            console.log("Congratulatios Shradha");
        },()=>{
            console.log("Sorry Shradha ");
        });
    }, ()=>{
        console.log("failure2 : weak connection ");
    });
},
()=>{
    console.log("Weak connection , data not saved ");
})


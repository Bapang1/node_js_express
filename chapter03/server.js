// const app = require("./src/app")

// app.listen(3000,()=>{
//     console.log("server is running on port 300");
    
// })


const app = require("./src/app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

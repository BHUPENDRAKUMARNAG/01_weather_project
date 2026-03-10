import axios from "axios";
import readline from "readline";

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})
rl.question("Enter The City Name : ", async(city)=>{
    const apiKey = `6880dac181c0e73cb1556987421904f5`;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try{
        const res = await axios.get(url);
        console.log(`The City Name is : ${city}`)
        console.log(`Temperature in ${city} is ${res.data.main.temp}°C`);
    }catch(err){
        console.log("Error fetching data : " + err.message);
    } finally{
        rl.close();
    }
})
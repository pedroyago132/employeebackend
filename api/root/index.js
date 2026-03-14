import express from 'express';
import fetch from 'node-fetch';
import { db, ref, set, get, child, push, update, remove } from '../databaseConfig/index.js'
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import setupSwagger from './rootIndex.js';


const app = express()

await setupSwagger(app);

app.use(cors())
app.use(express.json())

//////////////////////////
// GET DATA
//////////////////////////

app.get("/data", async (req,res)=>{

const snapshot = await get(ref(db,"employees"))

const employeesData = snapshot.val() || {}

const employees = []
const clocks = []

for(const id in employeesData){

const emp = employeesData[id]

employees.push({
id,
first_name:emp.first_name,
last_name:emp.last_name
})

if(emp.clocks){

for(const clockId in emp.clocks){

clocks.push({
employee_id:id,
...emp.clocks[clockId]
})

}

}

}

res.json({ employees, clocks })

})

//////////////////////////
// CREATE EMPLOYEE
//////////////////////////

app.post("/employee", async (req,res)=>{

const employee = req.body

const employeeRef = push(ref(db,"employees"))

await set(employeeRef,{
first_name:employee.first_name,
last_name:employee.last_name
})

res.json({
id: employeeRef.key,
...employee
})

})

//////////////////////////
// CLOCK
//////////////////////////

app.post("/clock", async (req,res)=>{

try{

const { employee_id, clock_in_datetime, clock_out_datetime } = req.body

const clocksRef = ref(db, "employees/" + employee_id + "/clocks")

const snapshot = await get(clocksRef)

const clocks = snapshot.val() || {}

let openClockKey = null

for(const key in clocks){

if(!clocks[key].clock_out_datetime){
openClockKey = key
break
}

}

if(openClockKey && clock_out_datetime){

await update(
ref(db, "employees/"+employee_id+"/clocks/"+openClockKey),
{ clock_out_datetime }
)

}else{

const newRef = push(clocksRef)

await set(newRef,{
clock_in_datetime,
clock_out_datetime:null
})

}

res.json({message:"clock updated"})

}catch(err){

res.status(500).json(err)

}

})

//////////////////////////
// IMPORT JSON
//////////////////////////

app.post("/import", async (req,res)=>{

try{

const data = req.body

if(data.employees){

for(const emp of data.employees){

const newRef = push(ref(db,"employees"))

await set(newRef,emp)

}

}

if(data.clocks){

for(const c of data.clocks){

const newRef = push(ref(db,"clocks"))

await set(newRef,c)

}

}

res.json({message:"imported"})

}catch(err){

res.status(500).json(err)

}

})

//////////////////////////
// SERVER
//////////////////////////

app.listen(3000,()=>{

console.log("server running on 3000")

})
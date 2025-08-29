import React, { Component ,useState} from 'react'
// import {Form} from "react-bootstrap"
import Form from "./form"
import Active from './active'
import Complete from './complete'

export default function App(){
// let [name,setName]=useState("")
// console.log(this);
// let okk=(e)=>{
//     console.log(this);
//     let namea=document.querySelector("#name")
//     e.preventDefault()
//     console.log("parent");
//     setName(namea.value)
//     console.log(namea.value);
// }
let [ tasks,setTasks]=useState([])

// let [click,setClick]=useState([])
let okk=(e)=>{
    e.preventDefault()
    // add a new task in pending work
    //id ,title, status 
    let title=document.querySelector("#taskk").value.trim()
    if (!title) return
    // let allTasks=tasks
    // allTasks.push({id:Date.now(),title:title,status:0})
    setTasks([...tasks,{id:Date.now(),title:title,status:0}])
    console.log(tasks);
    console.log("parent");
    document.querySelector("#taskk").value=" "

}
let check=(id)=>{
   
    // clickTAsk=tasks.find((e)=>e.id===id)
    let updated = tasks.map((t) =>
        t.id === id ? { ...t, status: 1 } : t
    )
    setTasks(updated)
    console.log(id);
}

let handleCross=(id)=>{
    let updated=tasks.map((e)=>e.id===id?{}:e)
    setTasks(updated)
    console.log("ok");
    // e.preventDefault()
}

return(
    <>
    <nav className='navbar bg-danger'>
        <h2 className='navbar-brand text-white ps-3'>Todo App</h2>
    </nav>
            <div className='container'>
                <div className='row mt-5'>
                    <div className='col-12'>
                        <Form handle={okk}/>
                    </div>
                </div>
                <div className='row mt-5'>
                    <div className='col-6'>
                        <h3>Acitve tasks</h3>
                        <Active items={tasks} check={check}/>
                    </div>
                    <div className='col-6'>
                        <h3>Completed Tasks</h3>
                        <Complete items={tasks} handle={handleCross}/>
                    </div>
                </div>
            </div>
            

        
   
    </>
)
}
import React, { Component, useState } from 'react'
export default function Form(props){

    

    return(
        <>
        <form onSubmit={props.handle}>
            <label>Add Task</label><br></br>
            <input type="text" id="taskk" className='form-control'></input><br></br>
            <input type="submit" className='btn btn-danger'></input>
        </form>
      
        </>
    )
}
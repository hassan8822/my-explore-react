
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'
import Bolwer from './Bolwer'
import User from './Users'
import { Suspense } from 'react'
import Friends from './Friends'


const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
.then(res => res.json())

const fetchFriends = async() =>{
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  return res.json();

}



function App() {
  const friendsPromise =fetchFriends();

 function handleClick(){
  alert('I am clicked.')
 }
 const handleClick3 = ()=>{
  alert("I am clicked2")
 }

 const handleAdd4 =(num) =>{
  const newNum =num + 4;
  alert(newNum);

 }


  return (
    <>
   

    <Bolwer></Bolwer>
    <Batsman></Batsman>

    <Counter></Counter>
    
      <h1>Vite + React</h1>

      <Suspense fallback ={<h2>Loading...</h2>}>
        <User fetchUsers ={fetchUsers}></User>
      </Suspense>

      <Suspense fallback ={<h2> Friends are coming for treat..</h2>}>
        <Friends friendsPromise ={friendsPromise}></Friends>
      </Suspense>

      

      <button onClick={handleClick}>Click me</button>
      <button onClick={handleClick3}>Click me</button>

      <button onClick={() => handleAdd4 (5)}>Click add 5</button>
     
    </>
  )
}

export default App

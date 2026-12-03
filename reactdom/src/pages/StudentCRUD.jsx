import axios from "axios";
function StudentCRUD(){
    //CREATE 
    function addUser(){
        axios.post("https://jsonplaceholder.typicode.com/users",{
            name: "Mahi",
            email: "mahi@gmail.com"
        })
        .then(response=>console.log("Added:",response.data))
        .catch(error=>console.log(error));
    }
    //READ
    function getUsers(){
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response=>console.log("Users:",response.data))
        .catch(error=>console.log(error));
    }
    //UPDATE
    function updateUser(){
        axios.put("https://jsonplaceholder.typicode.com/users/1",{
            name:"Update Mahi",
            email:"updated@gmail.com"
        })
        .then(response=>console.log("Updated:",response.data))
        .catch(error=>console.log(error));
    }
    //DELETE
    function deleteUser(){
        axios.delete("https://jsonplaceholder.typicode.com/users/1")
        .then(response=>console.log("Deleted Successfully"))
        .catch(error=>console.log(error));
    }
    return(
        <div>
            <h1>Student CRUD Operations</h1>
            <button onClick={addUser}>Add User</button>
            <button onClick={getUsers}>Get User</button>
            <button onClick={updateUser}>Update User</button>
            <button onClick={deleteUser}>Delete User</button>
        </div>
    )
}
export default StudentCRUD;
import { use } from "react"

export default function User({fetchUsers}){
    const cardStyles ={
        border:"2px solid green"
    }

    const users =use(fetchUsers)
    return(
        <div style={cardStyles}>
            <h3>user :{users.length} </h3>
        </div>
    )
}